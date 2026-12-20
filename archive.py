"""花期的阶段、计划、Markdown 档案与本机报告索引。"""
import datetime as dt
import os
from pathlib import Path
import tempfile

ROOT = Path(__file__).resolve().parent
ARCHIVE = ROOT / '个人档案'
REPORTS = ROOT / '医疗报告'
NOTES = ('用户偏好', '最近记忆')
STAGES = ('未设置', '备孕', '孕期')
CATEGORIES = ('产检', '复诊', '检查', '生活', '待办')
MEALS = {'breakfast': '早餐', 'lunch': '午餐', 'dinner': '晚餐', 'snacks': '加餐'}
LABELS = {'period': '月经', 'lh': '排卵试纸', 'temp': '基础体温 ℃', 'intimacy': '同房', 'folate': '叶酸',
          'weight': '体重 kg', 'bp': '血压 mmHg', 'sleep': '睡眠 h', 'moves': '胎动次数',
          'minutes': '观察时长 min', 'symptoms': '身体感受', **MEALS, 'note': '备注'}


def setup(db):
    db.execute('CREATE TABLE IF NOT EXISTS profile (id INTEGER PRIMARY KEY, stage TEXT, due TEXT, lmp TEXT)')
    db.execute('CREATE TABLE IF NOT EXISTS plans (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT, time TEXT,'
               'category TEXT, title TEXT, note TEXT, done INTEGER)')
    db.execute('INSERT OR IGNORE INTO profile VALUES (1, ?, NULL, NULL)', (STAGES[0],))
    for directory in (ARCHIVE, REPORTS):
        directory.mkdir(mode=0o700, exist_ok=True)
    for name in NOTES:
        path = ARCHIVE / (name + '.md')
        if not path.exists():
            path.write_text('# ' + name + '\n\n', encoding='utf-8')


def parse_date(value):
    try:
        date = dt.date.fromisoformat(value)
        if date.year < 1900 or date.isoformat() != value:
            raise ValueError()
        return date
    except (TypeError, ValueError):
        raise ValueError('请核对日期，使用 YYYY-MM-DD 格式') from None


def set_profile(db, data):
    stage = data.get('stage')
    if stage not in STAGES:
        raise ValueError('请选择阶段')
    if stage == '孕期':
        lmp = data.get('lmp') or None
        due = data.get('due') or None
        if lmp and due:
            raise ValueError('请选用预产期或末次月经首日中的一项')
        today = dt.date.today()
        if lmp:
            date = parse_date(lmp)
            if date > today:
                raise ValueError('末次月经首日不能晚于今天')
            due = (date + dt.timedelta(days=280)).isoformat()
        if due and (parse_date(due)-today).days > 280:
            raise ValueError('预产期距今超过 40 周，请核对日期')
        db.execute('UPDATE profile SET due=?, lmp=?', (due, lmp))
    db.execute('UPDATE profile SET stage=?', (stage,))


def profile(db):
    stage, due, lmp = db.execute('SELECT stage,due,lmp FROM profile').fetchone()
    result = {'stage': stage, 'due': due, 'lmp': lmp}
    if stage == '孕期' and due:
        remaining = (parse_date(due)-dt.date.today()).days
        weeks, days = divmod(280-remaining, 7)
        result.update(remaining=remaining, weeks=weeks, extra=days)
    return result


def write_plan(db, plan):
    plan_id = plan.get('id')
    if plan_id is not None:
        if type(plan_id) is not int or not db.execute('SELECT 1 FROM plans WHERE id=?', (plan_id,)).fetchone():
            raise ValueError('找不到对应计划，请刷新')
        if plan.get('remove') is True:
            db.execute('DELETE FROM plans WHERE id=?', (plan_id,))
            return plan_id
        if type(plan.get('done')) is bool:
            db.execute('UPDATE plans SET done=? WHERE id=?', (plan['done'],plan_id))
            return plan_id
    day = parse_date(plan.get('date')).isoformat()
    time = plan.get('time','')
    if time:
        try:
            if dt.datetime.strptime(time, '%H:%M').strftime('%H:%M') != time:
                raise ValueError()
        except (TypeError, ValueError):
            raise ValueError('请填写正确的时间') from None
    title = plan.get('title','')
    note = plan.get('note','')
    category = plan.get('category','待办')
    if category not in CATEGORIES or not isinstance(title,str) or not title.strip() or len(title)>100:
        raise ValueError('请检查类别，计划名称需为 1 至 100 字')
    if not isinstance(note,str) or len(note)>2000:
        raise ValueError('计划备注最多 2000 字')
    values = (day,time,category,title.strip(),note)
    if plan_id is not None:
        db.execute('UPDATE plans SET date=?, time=?, category=?, title=?, note=? WHERE id=?', (*values,plan_id))
        return plan_id
    same = db.execute('SELECT id FROM plans WHERE date=? AND time=? AND category=? AND title=? AND note=?', values).fetchone()
    if same:
        return same[0]
    return db.execute('INSERT INTO plans(date,time,category,title,note,done) VALUES(?,?,?,?,?,0)',values).lastrowid


def plans(db):
    rows = db.execute('SELECT id,date,time,category,title,note,done FROM plans ORDER BY done,date,time,id')
    return [dict(zip(('id','date','time','category','title','note','done'),row)) for row in rows]


def report_names():
    files = []
    for root, dirs, names in os.walk(REPORTS):
        dirs[:] = [d for d in dirs if not d.startswith('.')]
        for name in names:
            path = Path(root) / name
            if name.startswith('.') or name.lower() in ('desktop.ini', 'thumbs.db'):
                continue
            if not path.is_symlink() and path.is_file():
                files.append(str(path.relative_to(REPORTS)))
    return sorted(files,reverse=True)


def note_text(name):
    if name not in NOTES:
        raise ValueError('请选择用户偏好或最近记忆')
    return (ARCHIVE / (name+'.md')).read_text(encoding='utf-8-sig')


def write_file(name, body):
    path = ARCHIVE / (name+'.md')
    temp = tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', dir=ARCHIVE, delete=False)
    try:
        with temp:
            temp.write(body)
        # Windows 需要先关闭临时文件，才能替换目标。
        os.replace(temp.name, path)
    finally:
        Path(temp.name).unlink(missing_ok=True)


def edit_note(data):
    name = data.get('name')
    body = data.get('body')
    if not isinstance(body,str):
        raise ValueError('请填写文本')
    if note_text(name) != data.get('original'):
        raise ValueError('此文件刚被修改，请先复制草稿，关闭并重新打开')
    write_file(name,body)


def snapshot(db, days):
    p = profile(db)
    status = ['当前阶段为'+p['stage']]
    if p['stage']=='孕期' and p['due']:
        status.append('预产期 '+p['due']+('（按末次月经首日 '+p['lmp']+' 加 280 天估算）' if p['lmp'] else '（手动填写）'))
        status.append(f"截至 {dt.date.today()} 估算孕周为 {p['weeks']} 周 {p['extra']} 天")
    if p['stage']=='备孕':
        starts = [d for d,v in days.items() if v.get('period')=='开始']
        if starts:
            status.append('最近一次已记录月经首日 '+starts[-1])
        length = db.execute('SELECT length FROM settings').fetchone()[0]
        if length:
            status.append(f'常见周期 {length} 天')
    schedule = []
    for item in plans(db):
        check = 'x' if item['done'] else ' '
        schedule.append(f"- [{check}] {item['date']} {item['time']} · {item['category']} · {item['title']} （编号 {item['id']}）")
        if item['note']:
            schedule.append('  '+item['note'].replace('\n','\n  '))
    diary = []
    for day, entry in reversed(list(days.items())):
        diary.append('## '+day+'\n')
        for key, label in LABELS.items():
            if key in entry:
                diary.append('- '+label+'　'+str(entry[key]).replace('\n','\n  '))
        diary.append('')
    for name, content in [('当前状态',status),('计划',schedule),('日常记录',diary)]:
        body = '# '+name+'\n\n> 工作台自动整理。请通过花期或 garden.py 更新。\n\n'+'\n'.join(content)+'\n'
        path = ARCHIVE / (name+'.md')
        if not path.exists() or path.read_text(encoding='utf-8') != body:
            write_file(name,body)
