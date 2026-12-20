'use strict';
const icons = {
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
  "calendar-days": "<path d=\"M8 2v3\" />\n  <path d=\"M16 2v3\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M8 13h.01\" />\n  <path d=\"M12 13h.01\" />\n  <path d=\"M16 13h.01\" />\n  <path d=\"M8 17h.01\" />\n  <path d=\"M12 17h.01\" />\n  <path d=\"M16 17h.01\" />",
  "stethoscope": "<path d=\"M11 2v2\" />\n  <path d=\"M5 2v2\" />\n  <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" />\n  <path d=\"M8 15a6 6 0 0 0 12 0v-3\" />\n  <circle cx=\"20\" cy=\"10\" r=\"2\" />",
  "chart-line": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" />\n  <path d=\"m19 9-5 5-4-4-3 3\" />",
  "notebook-pen": "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" />\n  <path d=\"M2 6h4\" />\n  <path d=\"M2 10h4\" />\n  <path d=\"M2 14h4\" />\n  <path d=\"M2 18h4\" />\n  <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />",
  "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\" />",
  "thermometer": "<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0\" />",
  "test-tube-diagonal": "<path d=\"M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01 2.83 2.83 0 0 1 0-4L17 3\" />\n  <path d=\"m16 2 6 6\" />\n  <path d=\"M12 16H4\" />",
  "pill": "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7\" />\n  <path d=\"m8.5 8.5 7 7\" />",
  "heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />",
  "hard-drive": "<path d=\"M10 16h.01\" />\n  <path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\" />\n  <path d=\"M21.946 12.013H2.054\" />\n  <path d=\"M6 16h.01\" />",
  "plus": "<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />",
  "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
  "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 16v-4\" />\n  <path d=\"M12 8h.01\" />",
  "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" />\n  <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />",
  "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" />\n  <path d=\"M20 2v4\" />\n  <path d=\"M22 4h-4\" />\n  <circle cx=\"4\" cy=\"20\" r=\"2\" />",
  "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />\n  <path d=\"m15 5 4 4\" />",
  "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />",
  "flower": "<circle cx=\"12\" cy=\"12\" r=\"3\" />\n  <path d=\"M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5\" />\n  <path d=\"M12 7.5V9\" />\n  <path d=\"M7.5 12H9\" />\n  <path d=\"M16.5 12H15\" />\n  <path d=\"M12 16.5V15\" />\n  <path d=\"m8 8 1.88 1.88\" />\n  <path d=\"M14.12 9.88 16 8\" />\n  <path d=\"m8 16 1.88-1.88\" />\n  <path d=\"M14.12 14.12 16 16\" />",
  "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />",
  "baby": "<path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\" />\n  <path d=\"M15 12h.01\" />\n  <path d=\"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\" />\n  <path d=\"M9 12h.01\" />",
  "check": "<path d=\"M20 6 9 17l-5-5\" />",
  "calendar-plus": "<path d=\"M16 18h6\" />\n  <path d=\"M16 2v3\" />\n  <path d=\"M19 15v6\" />\n  <path d=\"M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M8 2v3\" />",
  "folder-heart": "<path d=\"M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417\" />\n  <path d=\"M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z\" />",
  "folder-open": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />",
  "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" />\n  <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />\n  <path d=\"M10 9H8\" />\n  <path d=\"M16 13H8\" />\n  <path d=\"M16 17H8\" />",
  "scale": "<path d=\"M12 3v18\" />\n  <path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\" />\n  <path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\" />\n  <path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\" />\n  <path d=\"M7 21h10\" />",
  "heart-pulse": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />\n  <path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />",
  "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />",
  "footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\" />\n  <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\" />\n  <path d=\"M16 17h4\" />\n  <path d=\"M4 13h4\" />",
  "smile": "<path d=\"M15 10V9\" />\n  <path d=\"M16.472 15a6 6 0 0 1-8.943 0\" />\n  <path d=\"M9 10V9\" />\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />"
};
const $ = s=>document.querySelector(s);
const main = $('#main');
const modal = $('#modal');
const pad = n=>String(n).padStart(2,'0');
const iso = d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const asDate = key=>new Date(key+'T12:00:00');
function offset(key,days) {
  const date = asDate(key);
  date.setDate(date.getDate()+days);
  return iso(date);
}
const short = key=>`${asDate(key).getMonth()+1}月${asDate(key).getDate()}日`;
function esc(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}
const fields = {
  weight:['体重','scale','honey'],
  bp:['血压','heart-pulse','coral'],
  moves:['胎动','footprints','blue'],
  sleep:['睡眠','moon','purple'],
  symptoms:['身体感受','smile','olive'],
  period:['月经','droplet','coral',['开始','经期','结束']],
  temp:['基础体温','thermometer','honey'],
  lh:['排卵试纸','test-tube-diagonal','blue',['阴性','弱阳','阳性','强阳','不确定']],
  folate:['叶酸','pill','olive',['是','否']],
  intimacy:['同房','heart','rose',['是','否']],
  note:['备注','notebook-pen','purple']
};
const meals = {
  breakfast: ['早餐', '如全麦面包、熟鸡蛋、牛奶'],
  lunch: ['午餐', '如米饭一碗、青菜炒肉丝'],
  dinner: ['晚餐', '如杂粮饭、番茄炖豆腐'],
  snacks: ['加餐', '可分行记录时间、食物和饮品']
};
const mealKeys = Object.keys(meals);
const templates = [
  ['回顾近 7 天的记录','calendar-days','结合当前阶段、最近记忆和近 7 天记录，按日期总结变化与缺失信息，列出未来一周的计划。'],
  ['整理就诊摘要和问题','stethoscope','结合个人档案和最近 30 天记录，列出就诊摘要、相关日期、测量值、症状和下次就诊要问的 3 个问题。区分实测和估算，省略同房细节。'],
  ['整理近期记忆','chart-line','按我的偏好，结合最近 14 天记录和计划，在最近记忆.md 中更新一段带日期的近况，保留原有重要事项和信息来源。'],
  ['用一句话记今天','notebook-pen','请记入今天的日常记录，只更新我提到的项目。我的记录是【填写实际情况】。'],
  ['安排下一次就诊','stethoscope','请把以下预约记入计划，整理需要携带的报告与想问医生的问题。预约信息是【填写日期、时间和地点】。'],
  ['回顾饮食，搭配下一餐','utensils','请根据近 7 天已记录的饮食和当前阶段，结合我的饮食偏好、过敏、忌口和医嘱，给出两种下一餐搭配和可替换的食材。说明建议的依据，空白餐次按未知处理。']
];
let state,toastTimer;
let today = iso(new Date());
let month = today.slice(0,7)+'-01';
let page = 'home';
function toast(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  toastTimer = setTimeout(()=> $('#toast').textContent='',3200);
}
async function request(payload) {
  const options = {headers:{'X-Garden':'1'}};
  if (payload) {
    options.method = 'POST';
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(payload);
  }
  let response;
  try {
    response = await fetch('/api',options);
  } catch {
    $('#status').textContent = '连接已断开';
    throw Error('请重新启动花期。Windows 双击「打开花期.bat」，macOS 双击「打开花期.command」。');
  }
  const result = await response.json();
  if (!response.ok) throw Error(result.error || '无法读取本机数据');
  $('#status').innerHTML = icon('hard-drive')+'本机存储';
  return result;
}
async function sync() {
  if (document.hidden || modal.open) return;
  const previous = state;
  const date = iso(new Date());
  try {
    const next = await request();
    if (modal.open || previous !== state) return;
    if (date !== today || next.version !== state?.version ||
        JSON.stringify(next.notes)!==JSON.stringify(state?.notes) ||
        JSON.stringify(next.reports)!==JSON.stringify(state?.reports)) {
      if (date !== today) month = date.slice(0,7)+'-01';
      today = date;
      state = next;
      render();
    }
  } catch (err) {
    if (!state) main.textContent = err.message;
  }
}
function cycle() {
  const start = Object.keys(state.days).filter(k=>state.days[k].period==='开始').pop();
  if (!start) return {};
  const day = Math.round((Date.parse(today)-Date.parse(start))/86400000)+1;
  const info = {start,day};
  if (state.length) {
    info.next = offset(start,state.length);
    info.from = offset(start,state.length-20);
    info.to = offset(start,state.length-15);
  }
  return info;
}
const pregnant = ()=>state.profile.stage==='孕期';
const planning = ()=>state.profile.stage==='备孕';
const pregnancyFields = ['weight','bp','sleep','moves','symptoms','note'];
const cycleFields = ['period','temp','lh','folate','intimacy','note'];
const everydayFields = ['weight','bp','sleep','folate','symptoms','note'];
const categories = ['产检','复诊','检查','生活','待办'];
function currentFields() {
  if (pregnant()) return pregnancyFields;
  return planning() ? cycleFields : everydayFields;
}
function gestation(key) {
  if (!pregnant() || !state.profile.due) return '';
  const count = 280+Math.round((Date.parse(key)-Date.parse(state.profile.due))/86400000);
  if (count<0 || count>308) return '';
  return `孕 ${Math.floor(count/7)} 周 ${count%7} 天`;
}
function banner(c) {
  const label = asDate(today).toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric',weekday:'long'});
  let title = '选择你的当前阶段';
  let detail = '随时可以切换阶段，记录和计划会一直保留。';
  let controls = `<button class="primary" data-stage="备孕">${icon('flower')}备孕中</button>
    <button class="primary warm" data-stage="孕期">${icon('baby')}已怀孕</button>`;
  if (pregnant() || planning()) {
    title = planning()?'记录你的月经周期':'开始孕期记录';
    detail = planning()?'填写最近一次月经首日，查看周期日历。':'填写预产期或末次月经首日，查看孕周和倒计时。';
    const {due,remaining,lmp,weeks} = state.profile;
    if (pregnant() && due) {
      title = gestation(today)||'请核对孕期日期';
      const countdown = remaining>0?`还有 ${remaining} 天`:remaining===0?'今天是预产期':`已过预产期 ${-remaining} 天`;
      const phase = weeks<14?'孕早期':weeks<28?'孕中期':'孕晚期';
      detail = `${gestation(today)?phase+' · ':''}${lmp?'估算':''}预产期 ${due} · ${countdown}`;
    }
    if (planning() && c.start) {
      title = `周期第 ${c.day} 天`;
      detail = `最近月经首日 ${short(c.start)} · 可填写常见周期长度查看估算`;
      if (c.next) detail = c.next<today ? '已过上次估算日期。如有新的月经首日，请补记。' :
          `估算易孕期 ${short(c.from)}至${short(c.to)} · 预计下次月经 ${short(c.next)}`;
    }
    const ready = pregnant()?due:c.start;
    controls=`<button class="primary" data-action="${ready?'log':'settings'}">${icon('plus')}${ready?'记录今天':pregnant()?'设置孕周':'记录经期首日'}</button>
      <button class="link" data-action="settings">${state.profile.stage} · 切换阶段 ${icon('chevron-right')}</button>`;
  }
  return `<section class="hero"><div class="hero-date">${icon('calendar-days')} ${label}</div>
    <h1>${title}</h1><p>${detail}</p><div class="inline">${controls}</div></section>`;
}
function legend() {
  const tags=[['dot','有记录'],['scheduled','有计划']];
  if (planning()) tags.push(['period','已记经期'],['fertile','估算易孕期'],['expected','预计月经']);
  if (pregnant() && state.profile.due) tags.push(['expected','预产期']);
  return tags.map(([cls,label])=>`<span class="tag"><i class="${cls}"></i>${label}</span>`).join('');
}
function planRows(plans,compact=false) {
  return plans.map(p=>{
    const date = p.date===today?'今天':compact?short(p.date):p.date;
    const week=gestation(p.date);
    return `<div class="task ${p.done?'finished':''}"><button class="tick" data-done="${p.id}" aria-label="${p.done?'重新打开':'完成'}${esc(p.title)}">${p.done?icon('check'):''}</button>
      <button class="taskText" data-plan="${p.id}"><span class="muted ${!p.done && p.date<today?'late':''}">${date} ${p.time} · ${p.category}${week?' · '+week:''}</span>
      <strong>${esc(p.title)}</strong>${!compact && p.note?`<span class="muted">${esc(p.note)}</span>`:''}</button>
      <button class="icon" data-plan="${p.id}" aria-label="编辑计划">${icon('chevron-right')}</button></div>`;
  }).join('');
}
function upcoming() {
  const next = state.plans.filter(p=>!p.done).slice(0,2);
  return `<section class="card upcoming"><div class="heading"><h2>近期计划</h2><button class="link" data-view="plans">全部计划 ${icon('chevron-right')}</button></div>
    ${next.length?planRows(next,true):`<button class="addPlan" data-new="${today}">${icon('calendar-plus')}${pregnant()?'添加产检或日常安排':'添加检查或日常安排'}${icon('plus')}</button>`}</section>`;
}
function plansPage() {
  const active=state.plans.filter(p=>!p.done);
  const done=state.plans.filter(p=>p.done);
  return `<div class="page"><div class="line"><h1>我的计划</h1><button class="primary" data-new="${today}">${icon('plus')}新建计划</button></div>
    <section class="card"><div class="heading"><h2>待完成</h2><span class="muted">${active.length} 项</span></div>
      ${planRows(active)||'<p class="empty">还没有计划。可以记下下次就诊的日期和想问的问题。</p>'}</section>
    ${pregnant()?`<section class="card"><h2>产检准备</h2><p class="help">选择一项加入计划，时间按医生或医院的安排填写。</p>
    <div class="inline">${['确认产检预约与检查要求','整理既往报告和用药清单','记录本次想问医生的问题','准备入院证件和待产物品'].map(v=>`<button class="light" data-template="${v}">${icon('plus')}${v}</button>`).join('')}</div></section>`:''}
    ${done.length?`<section class="card"><h2>已完成</h2>${planRows(done)}</section>`:''}</div>`;
}
function planForm(day,plan={},title='') {
  const category=plan.category || (pregnant()?'产检':'待办');
  openDialog(plan.id?'编辑计划':'新建计划',`<form id="plan" data-id="${plan.id||''}">
    <label>计划名称<input name="title" required maxlength="100" value="${esc(plan.title||title)}" placeholder="如门诊复查"></label>
    <div class="pair"><label>日期<input type="date" name="date" required min="1900-01-01" max="9999-12-31" value="${day}"></label>
    <label>时间（选填）<input type="time" name="time" value="${plan.time||''}"></label></div>
    <label>类别<select name="category">${categories.map(v=>`<option ${category===v?'selected':''}>${v}</option>`).join('')}</select></label>
    <label>地点、准备事项或问题<textarea name="note" maxlength="2000" rows="4">${esc(plan.note||'')}</textarea></label>
    ${footer(plan.id?'计划':'')}</form>`);
}
function openDay(day) {
  const plans=state.plans.filter(p=>p.date===day);
  const week=gestation(day);
  openDialog(day,`<p class="help">${week?'估算'+week+' · ':''}${plans.length} 项计划</p>
    ${planRows(plans)}<div class="inline">${day<=today?`<button class="primary" data-edit="${day}">${icon('notebook-pen')}${state.days[day]?'编辑记录':'添加记录'}</button>`:''}
    <button class="light" data-new="${day}">${icon('plus')}添加计划</button></div>`);
}
function filesPage() {
  const memos=Object.entries(state.notes).map(([name,text])=>{
    const hint=name==='用户偏好'?'记录称呼、沟通习惯、饮食偏好等':'记录近期变化、医生交代和下次要追踪的事';
    const content=text.replace(/^# [^\n]+\n/,'').trim()||hint;
    return `<section class="card"><div class="heading"><h2>${name}</h2><button class="link" data-note="${name}">编辑 ${icon('pencil')}</button></div><div class="memo">${esc(content)}</div></section>`;
  }).join('');
  return `<div class="page"><h1>健康档案</h1>
    <section class="card"><div class="heading"><h2 class="inline">${icon('folder-heart')}医疗报告</h2><button class="light" data-folder="reports">${icon('folder-open')}打开目录</button></div>
    <p class="help">把 PDF、照片等原件放进这个目录，可按日期建立子文件夹。点击报告即可复制查阅指令，再发给能读取本机文件的 AI 助手。</p>
    <p class="path">${esc(state.reportsFolder)}</p>
    ${state.reports.map((file,i)=>`<button class="prompt report" data-report="${i}">${icon('file-text')}<span>${esc(file)}</span> <small>复制查阅指令</small>${icon('copy')}</button>`).join('')||'<p class="muted">暂未放入报告</p>'}</section>
    <section class="card assistant-card"><div class="heading"><h2>个人档案 · Markdown</h2><button class="link" data-folder="archive">打开目录 ${icon('folder-open')}</button></div>
    <p class="help">花期会自动更新当前状态、日常记录和计划。用户偏好和最近记忆可以在这里编辑，也可以用文本编辑器或 AI 助手修改。</p>
    <div class="inline">${['当前状态','日常记录','计划'].map(n=>`<button class="light" data-doc="${n}">${icon('notebook-pen')}${n}.md</button>`).join('')}</div></section>
    ${memos}</div>`;
}
function editMemo(name) {
  openDialog(name+'.md',`<form id="memo" data-name="${name}"><label>Markdown 内容<textarea name="body" rows="10">${esc(state.notes[name])}</textarea></label>${footer()}</form>`);
}
async function folder(dir) {
  try {
    const r=await fetch('/open',{method:'POST',headers:{'Content-Type':'application/json','X-Garden':'1'},body:JSON.stringify({dir})});
    if (!r.ok) throw Error();
  } catch {
    toast('请手动打开工作台目录中的「'+(dir==='reports'?'医疗报告':'个人档案')+'」文件夹');
  }
}
async function viewDoc(name) {
  try {
    const r=await fetch('/doc/'+encodeURIComponent(name),{headers:{'X-Garden':'1'}});
    if (!r.ok) throw Error();
    openDialog(name+'.md',`<div class="sample">${esc((await r.json()).body)}</div>`);
  } catch { toast('无法读取，请打开个人档案目录查看'); }
}
function settings(stage=state.profile.stage) {
  const start = cycle().start;
  const {due,lmp} = state.profile;
  let body='';
  if (stage==='孕期') {
    body=`<label>孕周依据<select name="basis"><option value="due">医生给出的预产期</option><option value="lmp" ${lmp?'selected':''}>末次月经首日</option></select></label>
      <label id="dateLabel"><span>${lmp?'末次月经首日':'预产期'}（选填）</span><input name="date" type="date" min="1900-01-01" max="${lmp?today:offset(today,280)}" value="${lmp||due||''}"></label>
      <p class="muted">末次月经首日加 280 天可估算预产期。若医生已核定预产期，请直接填写该日期。日期留空也可以记录孕期情况。</p>`;
  }
  if (stage==='备孕') {
    body=`${start?`<div class="line"><span>最近月经首日　${start}</span><button type="button" class="link" data-edit="${start}">编辑当天</button></div>`:''}
      <label>${start?'新增':'最近一次'}月经首日（选填）<input type="date" name="start" min="1900-01-01" max="${today}"></label>
      <label>常见周期长度（天，选填）<input name="length" type="number" min="21" max="35" step="1" placeholder="例如 28" value="${state.length||''}"></label>
      <p class="muted">周期长度为相邻两次月经首日的间隔。日历估算适用于 21 至 35 天的稳定周期。周期不规律或不确定时请留空。</p>`;
  }
  openDialog('阶段设置',`<form id="settings"><label>当前阶段<select name="stage">${['未设置','备孕','孕期'].map(v=>`<option ${stage===v?'selected':''}>${v}</option>`).join('')}</select></label>${body}${footer()}</form>`);
  const inputs=$('#settings').elements;
  inputs.stage.onchange=()=>settings(inputs.stage.value);
  if (inputs.basis) inputs.basis.onchange=()=>{
    const useLmp=inputs.basis.value==='lmp';
    $('#dateLabel span').textContent=(useLmp?'末次月经首日':'预产期')+'（选填）';
    inputs.date.max=useLmp?today:offset(today,280);
    inputs.date.value=useLmp?(lmp||start||''):(lmp?'':due||'');
  };
}
function mealShortcuts(entry) {
  const buttons = mealKeys.map(key=>{
    const label = meals[key][0];
    const saved = Boolean(entry[key]);
    return `<button data-field="${key}" class="${saved?'recorded':''}" aria-label="${saved?'编辑':'记录'}${label}">
      ${icon(saved?'check':'plus')}${label}</button>`;
  });
  return `<div class="meal-shortcuts">${buttons.join('')}</div>`;
}

function mealTip(entry) {
  const foods = mealKeys.map(key=>entry[key]).join(' ');
  const protein = /豆腐|豆干|豆皮/.test(foods) ? '蒸蛋羹（蒸至全熟）' : '香菇炖豆腐';
  const vegetables = /西兰花/.test(foods) ? '清炒菠菜' : '蒜蓉西兰花';
  let suggestion = '一餐可以把主食、蔬菜和蛋白质食物搭在一起，例如杂粮饭、清炒时蔬和番茄炖豆腐。';
  if (entry.dinner) {
    suggestion = /燕麦/.test(foods) ? '明早可以试试全麦馒头、全熟鸡蛋和黄瓜。' : '明早可以试试燕麦粥、全熟鸡蛋和洗净的鲜果。';
  } else if (entry.lunch || entry.breakfast) {
    const meal = entry.lunch ? '晚餐' : '午餐';
    const staple = /米饭|杂粮饭/.test(foods) ? '蒸红薯' : '杂粮饭';
    suggestion = `${meal}可以试试${staple}、${protein}和${vegetables}。`;
  } else if (entry.snacks) {
    suggestion = `下一顿正餐可以用米饭搭配${protein}和${vegetables}。`;
  }
  if (pregnant()) return suggestion + ' 孕期请把肉、蛋和海鲜彻底做熟，奶制品选用经过杀菌的产品。';
  if (planning()) return suggestion + ' 备孕期间可常选深绿叶菜和豆类，增加膳食叶酸来源。';
  return suggestion;
}

function mealEditor(entry, day, focus) {
  const expanded = mealKeys.includes(focus) || mealKeys.some(key=>entry[key]);
  const inputs = mealKeys.map(key=>{
    const [label, example] = meals[key];
    return `<label>${label}<textarea name="${key}" rows="${key==='snacks'?2:1}" maxlength="2000" placeholder="${example}">${esc(entry[key]||'')}</textarea></label>`;
  });
  return `<details class="meal-editor" ${expanded?'open':''}><summary>饮食记录</summary>
    <div class="more">${inputs.join('')}
      ${day===today?`<div class="meal-tip"><strong>搭配建议</strong><p id="meal-tip">${mealTip(entry)}</p></div>`:''}
    </div></details>`;
}

function edit(day,focus) {
  const entry=state.days[day] || {};
  const choice=key=>{
    const [label,,,choices]=fields[key];
    return `<label>${label}<select name="${key}"><option value="">未记录</option>${choices.map(c=>`<option ${entry[key]===c?'selected':''}>${c}</option>`).join('')}</select></label>`;
  };
  const number=(key,label,min,max,step=1)=>`<label>${label}<input type="number" step="${step}" min="${min}" max="${max}" name="${key}" value="${entry[key]??''}" placeholder="未记录"></label>`;
  const cycleInputs=`<div class="pair">${choice('period')}${number('temp','基础体温（℃）',30,45,0.01)}</div><div class="pair">${choice('lh')}${choice('intimacy')}</div>`;
  const daily=`<div class="pair">${number('weight','体重（kg）',0.1,999,0.01)}<label>血压（mmHg）<input name="bp" placeholder="如 115/75" value="${esc(entry.bp||'')}"></label></div>
    <div class="pair">${number('sleep','睡眠（小时）',0,24,0.01)}${choice('folate')}</div>
    <label>身体感受<input name="symptoms" maxlength="2000" placeholder="记录今天的变化或不适" value="${esc(entry.symptoms||'')}"></label>`;
  const movements=`<div class="pair">${number('moves','胎动（次）',0,9999)}${number('minutes','观察时长（分钟）',1,1440)}</div>
    <p class="muted">记录一次观察的次数和时长。如胎动较平常减少、停止或模式改变，请立即联系产科。<a href="https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/" target="_blank" rel="noreferrer">查看说明</a></p>`;
  const extra=(title,content,keys)=>`<details ${keys.some(k=>entry[k]!=null)?'open':''}><summary>${title}</summary><div class="more">${content}</div></details>`;
  openDialog(day+' 记录',`<form id="entry" data-day="${day}">
    ${planning()?cycleInputs:''}${daily}
    ${pregnant()?movements:extra('胎动观察',movements,['moves'])}
    ${mealEditor(entry,day,focus)}
    <label>备注<textarea rows="2" name="note" maxlength="2000" placeholder="测量时间、其他读数或想问医生的问题">${esc(entry.note||'')}</textarea></label>
    ${planning()?'':extra('经期和备孕记录',cycleInputs,cycleFields.slice(0,3).concat('intimacy'))}
    ${footer(state.days[day]?'当天记录':'')}</form>`);
  const form = $('#entry');
  const tip = $('#meal-tip');
  if (tip) {
    form.querySelector('.meal-editor').oninput = ()=>{
      tip.textContent = mealTip(Object.fromEntries(mealKeys.map(key=>[key,form.elements[key].value.trim()])));
    };
  }
  if (focus) form.elements[focus].focus();
  if (mealKeys.includes(focus)) form.querySelector('.meal-editor').scrollIntoView({block:'start'});
}
function submitForm(form) {
  const data=Object.fromEntries(new FormData(form));
  if (form.id==='memo') {
    const name=form.dataset.name;
    return save({memo:{name,body:data.body,original:state.notes[name]}});
  }
  if (form.id==='plan') {
    if (form.dataset.id) data.id=Number(form.dataset.id);
    return save({plan:data});
  }
  if (form.id==='settings') {
    const payload={profile:{stage:data.stage}};
    if (data.basis && data.date) payload.profile[data.basis]=data.date;
    if (data.stage==='备孕') payload.length=data.length?Number(data.length):null;
    if (data.start) Object.assign(payload,{date:data.start,entry:{period:'开始'}});
    return save(payload);
  }
  for (const key of mealKeys) data[key]=data[key].trim();
  const entry=Object.fromEntries(Object.entries(data).map(([k,v])=>[k,v||null]));
  for (const key of ['weight','sleep','minutes','moves','temp']) {
    if (entry[key]!==null) entry[key]=Number(entry[key]);
  }
  if (!Object.values(entry).some(v=>v!==null)) {
    $('.error').textContent='请填写至少一项，或使用删除按钮移除当天记录。';
    return;
  }
  save({date:form.dataset.day,entry});
}
async function completePlan(id) {
  const item=state.plans.find(p=>p.id===id);
  try {
    state=await request({version:state.version,plan:{id,done:!item.done}});
    if (modal.open) openDay(item.date);
    render();
    toast(item.done?'已重新打开':'计划已完成');
  } catch(err) {
    modal.close();
    toast(err.message);
    sync();
  }
}

function calendar(c) {
  const start = asDate(month);
  const lead = (start.getDay()+6)%7;
  const size = new Date(start.getFullYear(),start.getMonth()+1,0).getDate();
  const cells = [];
  for (let i=-lead;i<Math.ceil((lead+size)/7)*7-lead;i++) {
    const key = offset(month,i);
    const entry = state.days[key];
    const current = key===today;
    const inMonth = i>=0 && i<size;
    const fertile = c.from && key>=c.from && key<=c.to;
    const due=pregnant() && key===state.profile.due;
    const scheduled=state.plans.some(p=>p.date===key && !p.done);
    const type = due?'expected':planning() && entry?.period ? 'period' : fertile ? 'fertile' : key===c.next ? 'expected' : '';
    const label = [key,current?'今天':'',entry?.period?'月经'+entry.period:'',scheduled?'有计划':'',gestation(key),due?'预产期':type==='expected'?'预计月经':'',type==='fertile'?'估算易孕期':'',entry?'有记录':''].filter(Boolean).join(' ');
    cells.push(`<button class="cell ${inMonth?'':'faded'} ${current?'current':''}" data-day="${key}" aria-label="${label}" title="${label}" ${key<'1900-01-01'?'disabled':''}>
      <span class="num ${type} ${scheduled?'scheduled':''}">${asDate(key).getDate()}</span>${entry?'<span class="dot"></span>':''}</button>`);
  }
  return `<section class="card calendar"><div class="heading"><h2>${pregnant()?'孕期日历':planning()?'周期日历':'日历'}</h2>
    <div class="datebar">${month.slice(0,7)!==today.slice(0,7)?'<button class="today" data-shift="0">今天</button>':''}
    <button class="icon" data-shift="-1" aria-label="上个月" ${month==='1900-01-01'?'disabled':''}>${icon('chevron-left')}</button>
    ${start.getFullYear()} 年 ${start.getMonth()+1} 月
    <button class="icon" data-shift="1" aria-label="下个月" ${month>='9999-12-01'?'disabled':''}>${icon('chevron-right')}</button></div></div>
    <div class="week">${[...'一二三四五六日'].map(v=>`<span>${v}</span>`).join('')}</div>
    <div class="month">${cells.join('')}</div>
    <div class="legend">${legend()}
      ${planning()?`<button class="link" data-action="info">${icon('info')}估算说明</button>`:'<span class="hint">选择日期查看或添加计划</span>'}</div></section>`;
}
function describe(entry,key) {
  if (key==='weight') return entry.weight+' kg';
  if (key==='bp') return entry.bp+' mmHg';
  if (key==='sleep') return '睡眠 '+entry.sleep+' h';
  if (key==='moves') return `胎动 ${entry.moves} 次 / ${entry.minutes} 分钟`;
  if (key==='symptoms') return '身体感受 · '+esc(entry.symptoms);
  if (key==='temp') return entry.temp.toFixed(2)+' ℃';
  if (key==='folate') return entry.folate==='是'?'已服叶酸':'未服叶酸';
  if (key==='intimacy') return entry.intimacy==='是'?'有同房':'无同房';
  if (key==='note') return '已写备注';
  return fields[key][0]+' · '+entry[key];
}
function quick() {
  const entry = state.days[today] || {};
  const buttons = currentFields().map(key=>{
    const [name,symbol,color]=fields[key];
    const value=key==='symptoms'?'已记感受':key==='moves'?`胎动 ${entry.moves} 次`:entry[key]!=null?describe(entry,key):name;
    return `<button data-field="${key}" class="${entry[key]!=null?'done':''}"><span class="symbol ${color}">${icon(symbol)}</span>${entry[key]!=null?value:name}</button>`;
  });
  return `<section class="card"><div class="heading"><h2>今日记录</h2><button class="link" data-action="log">编辑全部 ${icon('chevron-right')}</button></div>
    <div class="quick">${buttons.join('')}</div>
    <div class="meal-strip"><span class="inline">${icon('utensils')}饮食</span>${mealShortcuts(entry)}</div></section>`;
}
function promptButton(i) {
  const [title,symbol] = templates[i];
  return `<button class="prompt" data-copy="${i}" title="复制指令">${icon(symbol)}${title}${icon('copy')}</button>`;
}
function assistant() {
  return `<section class="card assistant-card"><div class="heading"><h2 class="inline">${icon('sparkles')}AI 助手</h2>
    <button class="link" data-view="assistant">使用方法 ${icon('chevron-right')}</button></div>${promptButton(0)}${promptButton(1)}</section>`;
}
function guide() {
  return `<div class="page"><h1>AI 助手</h1>
    <div class="card assistant-card"><h2>在对话里使用花期</h2>
    <p class="help">用支持读写本机文件、运行 Python 的 AI 助手打开花期文件夹。点击下方指令复制，粘贴到对话中，填好【】里的内容后发送。保存后，花期会自动刷新。</p>
    <p class="muted">花期将数据保存在本机。复制的指令包含工作台路径。发送前，请确认你愿意让所选助手处理相关记录或报告。</p></div>
    ${[3,0,5,4,1,2].map(i=>`<section class="card">${promptButton(i)}<p class="sample">${templates[i][2]}</p><button class="link" data-copy="${i}">复制指令 ${icon('copy')}</button></section>`).join('')}</div>`;
}
async function copyPrompt(index,report) {
  const task=report===undefined?templates[index][2]:`请查阅「医疗报告」目录中的文件 ${JSON.stringify(state.reports[report])}，按原文整理日期、项目、数值、单位、参考区间和医生意见，标注页码与看不清的内容，列出复诊可问的问题。`;
  const value = `请在本机花期工作台目录「${state.folder}」中先阅读 AGENTS.md，按其中的说明使用 garden.py 和个人档案。${task}`;
  try {
    await navigator.clipboard.writeText(value);
    toast('指令已复制，请粘贴到 AI 助手的对话中');
  } catch {
    openDialog('复制到 AI 助手',`<textarea readonly rows="7">${esc(value)}</textarea>`);
    modal.querySelector('textarea').select();
  }
}
function historyPage() {
  const todayEntry = state.days[today] || {};
  const dates = Object.keys(state.days).reverse();
  const rows = dates.map(key=>{
    const entry = state.days[key];
    const details = Object.keys(entry).filter(k=>k!=='note' && k!=='minutes' && !mealKeys.includes(k)).map(k=>describe(entry,k));
    const diet = mealKeys.filter(k=>entry[k]).map(k=>`<p class="meal-line"><span>${meals[k][0]}</span>${esc(entry[k])}</p>`).join('');
    return `<div class="row"><time>${key}</time><div>${details.join('　')}${diet}${entry.note?`<p class="muted">${esc(entry.note)}</p>`:''}</div><button class="link" data-date="${key}">编辑 ${icon('pencil')}</button></div>`;
  });
  const metric = planning()?'temp':'weight';
  const label = fields[metric][0];
  const unit = planning()?'℃':'kg';
  const hasValues = dates.some(d=>d>=offset(today,-29) && state.days[d][metric]!=null);
  return `<div class="page"><div class="line"><h1>记录与趋势</h1><button class="primary" data-action="log">${icon('plus')}记录今天</button></div>
    <section class="card diet"><div class="heading"><h2 class="inline">${icon('utensils')}今日饮食</h2>${mealShortcuts(todayEntry)}</div>
      <div class="meal-tip"><strong>搭配建议</strong><p>${mealTip(todayEntry)}</p></div>
      <button class="link" data-copy="5">${icon('copy')}复制近 7 天饮食分析指令</button></section>
    <section class="card"><div class="heading"><h2>${label}</h2><span class="muted">近 30 天 · ${unit}</span></div>
    ${hasValues?`<canvas class="chart" aria-label="近 30 天${label}，数值详见下方记录"></canvas>`:`<p class="empty">记录${label}后，这里会显示趋势图。</p>`}</section>
    <section class="card"><div class="heading"><h2>全部记录</h2><span class="muted">共 ${dates.length} 天</span></div>
    ${rows.join('')||'<p class="empty">还没有记录。可在日历上选择日期补记。</p>'}</section></div>`;
}
function drawChart() {
  const canvas = $('.chart');
  if (!canvas) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  const ctx = canvas.getContext('2d');
  ctx.scale(devicePixelRatio,devicePixelRatio);
  const dates = Array.from({length:30},(_,i)=>offset(today,i-29));
  const values = dates.map(day=>state.days[day]?.[planning()?'temp':'weight']);
  const temps = values.filter(Boolean);
  const low = Math.floor(Math.min(...temps)*10)/10-.1;
  const high = Math.ceil(Math.max(...temps)*10)/10+.1;
  const x = i=>48+i*(width-70)/29;
  const y = t=>12+(high-t)/(high-low)*(height-48);
  ctx.font='12px sans-serif';
  ctx.fillStyle='#617067';
  for (let i=0;i<5;i++) {
    const tick=low+(high-low)*i/4;
    ctx.fillText(tick.toFixed(2),0,y(tick)+4);
    ctx.fillStyle='#e0e6da';
    ctx.fillRect(44,y(tick),width-58,1);
    ctx.fillStyle='#617067';
  }
  ctx.textAlign='center';
  for (const i of [0,7,14,21,29]) ctx.fillText(dates[i].slice(5).replace('-','/'),x(i),height-8);
  ctx.strokeStyle=ctx.fillStyle='#37785d';
  ctx.lineWidth=2;
  values.forEach((t,i)=>{
    if (!t) return;
    if (values[i-1]) {
      ctx.beginPath();
      ctx.moveTo(x(i-1),y(values[i-1]));
      ctx.lineTo(x(i),y(t));
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x(i),y(t),3.5,0,Math.PI*2);
    ctx.fill();
  });
}
function render() {
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.view===page));
  if (page==='plans') main.innerHTML=plansPage();
  if (page==='files') main.innerHTML=filesPage();
  if (page==='assistant') main.innerHTML=guide();
  if (page==='history') {
    main.innerHTML=historyPage();
    drawChart();
  }
  if (page==='home') {
    const info = planning()?cycle():{};
    main.innerHTML=banner(info)+`<div class="grid">${calendar(info)}<div class="stack">${quick()}${upcoming()}</div></div><div class="lower">${assistant()}<section class="card"><div class="heading"><h2 class="inline">${icon('folder-heart')}健康档案</h2><button class="link" data-view="files">查看档案 ${icon('chevron-right')}</button></div><button class="prompt" data-folder="reports">${icon('folder-open')}医疗报告 · ${state.reports.length} 份 ${icon('chevron-right')}</button><button class="prompt" data-view="files">${icon('notebook-pen')}用户偏好与最近记忆 ${icon('chevron-right')}</button></section></div>`;
  }
}
function openDialog(title,body) {
  modal.innerHTML=`<div class="heading"><h2 id="title">${title}</h2><button class="icon" data-action="close" aria-label="关闭">${icon('x')}</button></div>${body}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop=0;
}
function footer(remove='') {
  return `<p role="alert" class="error"></p><div class="actions">${remove?'<button type="button" class="danger" data-action="delete">删除'+remove+'</button>':''}
    <button type="button" class="light" data-action="close">取消</button><button type="submit" class="primary">保存</button></div>`;
}

async function save(payload) {
  const form=modal.querySelector('form');
  form.querySelectorAll('button').forEach(b=>b.disabled=true);
  try {
    state=await request({...payload,version:state.version});
    modal.close();
    render();
    toast('已保存到本机');
  } catch(err) {
    form.querySelector('.error').textContent=err.message;
    form.querySelectorAll('button').forEach(b=>b.disabled=false);
  }
}
modal.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target;
  submitForm(form);
});
function explain() {
  openDialog('估算说明',`<p class="help">月经首日是周期第 1 天。按常见周期长度减去 14 估算排卵所在的周期日，再把当天及此前 5 天标为估算易孕期。例如，28 天的周期对应第 9 至 14 天。</p>
    <p class="help">即使周期规律，实际排卵日期也可能变化。此估算仅供安排记录参考，不能确认排卵、判断怀孕或用于避孕。日历只估算最近一次已记录首日对应的周期。粉色只标注手动记录的经期日期。</p>
    <a target="_blank" rel="noreferrer" href="https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021/">美国生殖医学学会（ASRM）参考资料 ↗</a>`);
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if (!button || !state) return;
  const {view,date,shift,action,field,copy}=button.dataset;
  const d=button.dataset;
  if (d.stage) return settings(d.stage);
  if (d.day) return openDay(d.day);
  if (d.edit) return edit(d.edit);
  if (d.new) return planForm(d.new);
  if (d.template) return planForm(today,{},d.template);
  if (d.done) return completePlan(Number(d.done));
  if (d.folder) return folder(d.folder);
  if (d.note) return editMemo(d.note);
  if (d.doc) return viewDoc(d.doc);
  if (d.report!==undefined) return copyPrompt(null,Number(d.report));
  if (d.plan) {
    const item=state.plans.find(p=>p.id===Number(d.plan));
    return planForm(item.date,item);
  }
  if (view) {
    page=view;
    render();
    window.scrollTo(0,0);
  }
  if (shift!==undefined) {
    const d=asDate(month);
    d.setMonth(d.getMonth()+Number(shift));
    month=shift==='0'?today.slice(0,7)+'-01':iso(d);
    render();
  }
  if (copy!==undefined) copyPrompt(Number(copy));
  if (date || field || action==='log') edit(date||today,field);
  if (action==='settings') settings();
  if (action==='close') modal.close();
  if (action==='info') explain();
  if (action==='delete') {
    if (button.dataset.armed) {
      if ($('#plan')) return save({plan:{id:Number($('#plan').dataset.id),remove:true}});
      const day = $('#entry').dataset.day;
      save({date:day,entry:Object.fromEntries(Object.keys(state.days[day]).map(k=>[k,null]))});
    } else {
      button.dataset.armed='1';
      button.textContent=$('#plan')?'确认删除计划？':'确认删除当天全部记录？';
    }
  }
});
document.querySelectorAll('[data-icon]').forEach(node=>node.innerHTML=icon(node.dataset.icon));
modal.addEventListener('close',sync);
window.addEventListener('focus',sync);
window.addEventListener('resize',drawChart);
document.addEventListener('visibilitychange',sync);
sync();
setInterval(sync,3000);

/*
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
