"""花期 · CLI 与本机工作台共用的数据接口。"""
import argparse
import datetime as dt
import json
import os
import re
import subprocess
import sys
import archive
from pathlib import Path
import sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from contextlib import contextmanager
import webbrowser
from urllib.request import urlopen
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent
DATABASE = ROOT / 'data' / 'garden.sqlite3'
ADDRESS = ('127.0.0.1', 18736)
HOST = '%s:%d' % ADDRESS
URL = 'http://' + HOST
CHOICES = {'period': ['开始', '经期', '结束'], 'lh': ['阴性', '弱阳', '阳性', '强阳', '不确定'],
           'folate': ['是', '否'], 'intimacy': ['是', '否']}
NUMBERS = {'weight': (0.1, 999), 'sleep': (0, 24), 'moves': (0,9999), 'minutes': (1,1440)}
TEXT_FIELDS = ('note', 'symptoms', *archive.MEALS)
FIELDS = [*CHOICES, *NUMBERS, 'temp', 'bp', *TEXT_FIELDS]


@contextmanager
def database():
    DATABASE.parent.mkdir(mode=0o700, exist_ok=True)
    db = sqlite3.connect(DATABASE, timeout=5)
    try:
        with db:
            db.execute('CREATE TABLE IF NOT EXISTS days (day TEXT PRIMARY KEY, entry TEXT NOT NULL)')
            db.execute('CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY, length INTEGER, version INTEGER)')
            db.execute('INSERT OR IGNORE INTO settings VALUES (1, NULL, 0)')
            archive.setup(db)
            yield db
            archive.snapshot(db, read(db)['days'])
    finally:
        db.close()


def date_key(value):
    if value == 'today':
        return dt.date.today().isoformat()
    if not isinstance(value, str):
        raise ValueError('请选择记录日期')
    try:
        day = dt.date.fromisoformat(value)
    except ValueError:
        raise ValueError('请使用 YYYY-MM-DD 日期') from None
    if day > dt.date.today() or day.year < 1900:
        raise ValueError('请填写 1900 年至今天的日期')
    return day.isoformat()


def validate(values):
    if not isinstance(values, dict) or values.keys() - set(FIELDS):
        raise ValueError('请检查记录字段')
    for key, value in values.items():
        if value is None:
            continue
        if key in CHOICES and value not in CHOICES[key]:
            raise ValueError('请检查选项')
        if key in NUMBERS:
            low, high = NUMBERS[key]
            if type(value) not in (int,float) or not low <= value <= high:
                raise ValueError('请核对'+archive.LABELS[key])
            if key in ('moves','minutes') and int(value) != value:
                raise ValueError('胎动次数和时长请填整数')
        if key == 'bp' and (not isinstance(value, str) or not re.fullmatch(r'[1-9][0-9]{1,2}/[1-9][0-9]{1,2}',value)):
            raise ValueError('血压格式为收缩压/舒张压，例如 115/75')
        if key in TEXT_FIELDS and (not isinstance(value, str) or len(value) > 2000):
            raise ValueError(archive.LABELS[key] + '请填写 2000 字以内的文本')
        if key in archive.MEALS and value and not value.strip():
            raise ValueError('请填写' + archive.MEALS[key] + '内容')
        if key == 'temp' and (type(value) not in (int, float) or not 30 <= value <= 45 or round(value, 2) != value):
            raise ValueError('请核对摄氏体温，最多保留两位小数')


def read(db, since=''):
    length, version = db.execute('SELECT length, version FROM settings').fetchone()
    days = {day: json.loads(data) for day, data in db.execute(
        'SELECT day, entry FROM days WHERE day>=? ORDER BY day', (since,))}
    return {'length': length, 'version': version, 'days': days}


def web_state(db):
    result = read(db)
    result.update(folder=str(ROOT), reportsFolder=str(archive.REPORTS),
                  profile=archive.profile(db), plans=archive.plans(db),
                  notes={name:archive.note_text(name) for name in archive.NOTES}, reports=archive.report_names())
    return result


def update(db, data):
    version = db.execute('SELECT version FROM settings').fetchone()[0]
    if data.get('version', version) != version:
        raise ValueError('数据已在其他窗口或 AI 助手中更新，请先复制草稿，再关闭并重新打开编辑框')
    if 'profile' in data:
        archive.set_profile(db, data['profile'])
    if 'plan' in data:
        data['plan']['id'] = archive.write_plan(db, data['plan'])
    if 'memo' in data:
        archive.edit_note(data['memo'])
    if 'length' in data:
        length = data['length']
        if length is not None and (type(length) is not int or not 21 <= length <= 35):
            raise ValueError('日历估算仅支持 21 至 35 天的稳定周期。可留空，仅记录。')
        db.execute('UPDATE settings SET length=?', (length,))
    if 'entry' in data:
        day = date_key(data.get('date'))
        values = data['entry']
        validate(values)
        row = db.execute('SELECT entry FROM days WHERE day=?', (day,)).fetchone()
        entry = json.loads(row[0]) if row else {}
        entry.update(values)
        entry = {k: v for k, v in entry.items() if v is not None and v != ''}
        if ('moves' in entry) != ('minutes' in entry):
            raise ValueError('请一起填写或清除胎动次数和观察时长')
        if entry:
            db.execute('INSERT OR REPLACE INTO days VALUES (?, ?)', (day, json.dumps(entry, ensure_ascii=False)))
        else:
            db.execute('DELETE FROM days WHERE day=?', (day,))
    db.execute('UPDATE settings SET version=version+1')


def open_directory(directory):
    if sys.platform == 'win32':
        os.startfile(str(directory))
    else:
        subprocess.run(['open', str(directory)], check=True)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send(self, status, body, mime='application/json'):
        if not isinstance(body, bytes):
            body = json.dumps(body, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', mime)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
        self.send_header('Referrer-Policy', 'no-referrer')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.headers.get('Host') != HOST:
            return self.send(403, {})
        files = {'/': ('index.html', 'text/html; charset=UTF-8'), '/app.js': ('app.js', 'text/javascript; charset=UTF-8'),
                 '/style.css': ('style.css', 'text/css'), '/meadow.webp': ('meadow.webp', 'image/webp')}
        if self.path in files:
            name, mime = files[self.path]
            return self.send(200, (ROOT / name).read_bytes(), mime)
        if self.path == '/ready':
            return self.send(200, {'app': 'huaqi-local-v1'})
        if self.path.startswith('/doc/') and self.headers.get('X-Garden') == '1':
            name = unquote(self.path[5:])
            if name in ('当前状态','日常记录','计划'):
                with database():
                    pass
                return self.send(200, {'body': (archive.ARCHIVE / (name+'.md')).read_text(encoding='utf-8')})
        if self.path == '/api' and self.headers.get('X-Garden') == '1':
            with database() as db:
                result = web_state(db)
            return self.send(200, result)
        self.send(404, {})

    def do_POST(self):
        if (self.path not in ('/api', '/open') or self.headers.get('Host') != HOST or self.headers.get('Origin') != URL
                or self.headers.get('X-Garden') != '1' or self.headers.get_content_type() != 'application/json'):
            return self.send(403, {})
        try:
            size = int(self.headers.get('Content-Length', '0'))
            if not 1 <= size <= 4000000:
                raise ValueError('记录过长')
            data = json.loads(self.rfile.read(size))
            if self.path == '/open':
                directory = {'reports':archive.REPORTS, 'archive':archive.ARCHIVE}.get(data.get('dir'))
                if not directory:
                    raise ValueError('请选择目录')
                open_directory(directory)
                return self.send(200, {})
            if not isinstance(data, dict) or type(data.get('version')) is not int:
                raise ValueError('请刷新页面')
            with database() as db:
                update(db, data)
                result = web_state(db)
            self.send(200, result)
        except ValueError as err:
            self.send(400, {'error': str(err)})
        except (sqlite3.Error, OSError, subprocess.CalledProcessError):
            self.send(500, {'error': '保存失败，请稍后重试'})


def serve(start_browser):
    try:
        server = ThreadingHTTPServer(ADDRESS, Handler)
    except OSError:
        try:
            with urlopen(URL + '/ready', timeout=2) as response:
                if json.load(response).get('app') != 'huaqi-local-v1':
                    raise ValueError()
        except Exception:
            raise SystemExit('本机端口 18736 已被占用，请关闭占用该端口的程序。')
        if start_browser:
            webbrowser.open(URL)
        return
    with database():
        pass
    print('花期工作台已启动', URL, '请保留此窗口，按 Ctrl + C 停止。', flush=True)
    if start_browser:
        webbrowser.open(URL)
    with server:
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


def main():
    os.umask(0o077)
    if sys.platform == 'win32':
        # 让助手通过管道读取中文 JSON 时也使用 UTF-8。
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='action', required=True)
    server = commands.add_parser('serve')
    server.add_argument('--open', action='store_true')
    show = commands.add_parser('show')
    show.add_argument('--days', type=int, help='最近 N 天，含今天')
    log = commands.add_parser('log')
    log.add_argument('--date', default='today')
    for name, options in CHOICES.items():
        log.add_argument('--' + name, choices=options)
    log.add_argument('--temp', type=float)
    for key in TEXT_FIELDS:
        log.add_argument('--' + key, help=archive.LABELS[key])
    log.add_argument('--bp')
    for key in NUMBERS:
        log.add_argument('--'+key, type=int if key in ('minutes','moves') else float)
    stage = commands.add_parser('stage')
    stage.add_argument('stage', choices=archive.STAGES)
    dates = stage.add_mutually_exclusive_group()
    dates.add_argument('--lmp')
    dates.add_argument('--due')
    commands.add_parser('status')
    commands.add_parser('reports')
    commands.add_parser('plans')
    plan = commands.add_parser('plan')
    plan.add_argument('--id', type=int)
    plan.add_argument('--date')
    plan.add_argument('--time',default='')
    plan.add_argument('--category',choices=archive.CATEGORIES, default='待办')
    plan.add_argument('--title')
    plan.add_argument('--note',default='')
    done = commands.add_parser('done')
    done.add_argument('id',type=int)
    done.add_argument('--undo',action='store_true')
    log.add_argument('--clear', nargs='+', choices=FIELDS)
    log.add_argument('--length', type=int, help='常见周期天数，0 关闭估算')
    args = parser.parse_args()
    if args.action == 'serve':
        serve(args.open)
        return
    try:
        with database() as db:
            if args.action == 'status':
                result = archive.profile(db)
            elif args.action == 'reports':
                result = archive.report_names()
            elif args.action == 'plans':
                result = archive.plans(db)
            elif args.action in ('plan','done','stage'):
                values = vars(args).copy()
                action = values.pop('action')
                if action == 'done':
                    values['done'] = not values.pop('undo')
                if action == 'stage' and (args.lmp or args.due) and args.stage != '孕期':
                    raise ValueError('请为孕期设置日期')
                data = {'profile' if action=='stage' else 'plan': values}
                update(db,data)
                result = {'saved':data}
            elif args.action == 'show':
                since = ''
                if args.days is not None:
                    if not 1 <= args.days <= 100000:
                        raise ValueError('天数超出范围')
                    since = (dt.date.today() - dt.timedelta(days=args.days - 1)).isoformat()
                result = read(db, since)
            else:
                fields = {k: vars(args)[k] for k in FIELDS if vars(args)[k] is not None}
                fields.update({k: None for k in args.clear or []})
                data = {}
                if fields:
                    data.update(date=date_key(args.date), entry=fields)
                if args.length is not None:
                    data['length'] = args.length or None
                if not data:
                    raise ValueError('请提供记录字段')
                update(db, data)
                result = {'saved': data}
    except ValueError as err:
        parser.error(str(err))
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
