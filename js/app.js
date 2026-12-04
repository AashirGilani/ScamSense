/* ScamSense front end. Plain JavaScript, no framework, no build step.
   How it works: the address after "#" picks a screen. render() draws it.
   Every clickable thing has data-do="action" and the actions are listed below. */

// ---------- Saved data ----------
const KEY = 'scamsense';
const fresh = () => ({ points: 0, week: 0, weekId: weekId(), streak: 0, stats: {}, passed: [], bookmarks: [], reminders: false, hide: false });
function weekId() { return Math.floor((Date.now() / 86400000 + 3) / 7); } // changes every Monday
function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked: keep going */ } }

let lang = read(KEY + '-lang') === 'ur' ? 1 : 0;   // 0 = English, 1 = Urdu
let user = read(KEY + '-user');                    // null means guest or not signed in
let data = Object.assign(fresh(), user ? read(KEY + '-data') : null);
let isGuest = false;

// Guest progress stays in memory only (FR-03).
function save() {
  // An unfinished round is not saved, so leaving it loses its points (as the dialog says).
  const kept = round && round.active ? Object.assign({}, data, round.before) : data;
  if (user) { write(KEY + '-user', user); write(KEY + '-data', kept); }
}

// ---------- Screen memory ----------
let round = null;        // the round being played
let busy = '';           // which screen is showing its loading state
let langChoice = lang;   // selection on the Language screen
let settings = null;     // selection on the Notifications screen
let boardTab = 'weekly';
let form = { mode: 'signup', value: '', error: false };
let current = '';        // current route

// Demo switch, only for showing error states without a server: add ?demo=name to the address.
// Names: offline, server, session, msgerror, nomessages, savederror, boarderror, boardempty
let demo = new URLSearchParams(location.search).get('demo');

// ---------- Helpers ----------
const $ = (sel) => document.querySelector(sel);
const t = (key, ...args) => TEXT[key][lang].replace(/\{(\d)\}/g, (_, i) => args[i]);
const L = (pair) => pair[lang];
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const btn = (label, action, kind = '', extra = '') => `<button class="btn ${kind}" data-do="${action}" ${extra}>${label}</button>`;
const loadingBtn = () => `<button class="btn" disabled><span class="spin">${icon('refresh')}</span>${t('wait')}</button>`;
const state = (ic, title, body, buttons) => `<div class="state"><div class="circle">${icon(ic)}</div><h2>${title}</h2><p class="muted">${body}</p></div><div class="actions">${buttons}</div>`;
const stat = (label, value) => `<div class="stat"><span class="small muted">${label}</span><b>${value}</b></div>`;
const levelPassed = (n) => data.passed.includes(n);
const levelOpen = (n) => n === 1 || levelPassed(n - 1);
const levelMessages = (n) => MESSAGES.filter((m) => m.level === n);
const messageText = (m) => (L(m.body) ? `<p>${L(m.body)}</p>` : '');
const isLink = (line) => line.endsWith('.example');
const line = (c) => (isLink(L(c.line)) ? `<span class="ltr">${L(c.line)}</span>` : L(c.line));
const sender = (m) => `<div class="sender"><div class="box">${icon('person')}</div><div><div class="strong">${L(m.sender)}</div><div class="small muted">${lang ? 'آج' : 'Today'}, ${m.time}</div></div></div>`;

function go(route) { if (location.hash === '#' + route) render(); else location.hash = route; }

// Short pause so the loading state can be seen, like a real network request.
function wait(name, then) {
  busy = name; render();
  setTimeout(() => { if (busy !== name) return; busy = ''; if (then) then(); else render(); }, 600);
}

let toastTimer;
function toast(text, kind = '') {
  clearTimeout(toastTimer);
  $('#toast').innerHTML = `<div class="toast ${kind ? 'info low' : ''}">${icon(kind ? 'lock' : 'check')}<span>${text}</span></div>`;
  toastTimer = setTimeout(() => { $('#toast').innerHTML = ''; }, 2500);
}

function dialog(title, body, buttons) {
  $('#dialog').innerHTML = `<div class="scrim"><div class="modal" role="alertdialog" aria-modal="true" aria-label="${title}"><h2>${title}</h2><p class="muted">${body}</p>${buttons}</div></div>`;
  $('#dialog .btn').focus();
}
function closeDialog() { $('#dialog').innerHTML = ''; }

let leaveTarget = 'start';
function askToLeave(target) {
  leaveTarget = target;
  dialog(t('leaveTitle'), t('leaveBody'), btn(t('keep'), 'close') + btn(t('leave'), 'leave', 'secondary'));
}

// ---------- Screens ----------
const screens = {
  home: () => `
    <div class="hero">
      <div class="bubble"><span>${t('heroScam')}</span><span class="tag bad">${t('scam')}</span></div>
      ${icon('shield')}
      <div class="bubble"><span>${t('heroReal')}</span><span class="tag good">${t('real')}</span></div>
    </div>
    <h1>${t('headline')}</h1>
    <p class="muted">${t('intro')}</p>
    <div class="grow"></div>
    <div class="actions">${btn(t('start'), 'start')}<p class="center-text small muted">${t('or')}</p>${btn(t('guest'), 'guest', 'secondary')}</div>`,

  account: () => `
    <h1>${t('account')}</h1>
    <div class="segment">${['signup', 'login'].map((m) => btn(t(m), 'mode', form.mode === m ? '' : 'secondary', `data-v="${m}" aria-pressed="${form.mode === m}"`)).join('')}</div>
    <label for="contact">${t('contact')}</label>
    <input type="text" id="contact" dir="ltr" autocomplete="username" placeholder="${t('example')}" value="${form.value.replace(/"/g, '&quot;')}" class="${form.error ? 'invalid' : ''}" aria-invalid="${form.error}" ${busy ? 'disabled' : ''}>
    ${form.error ? `<p class="field-error" role="alert">${icon('error')}<span>${t('contactError')}</span></p>` : `<p class="small muted">${t('later')}</p>`}
    <div class="grow"></div>
    ${busy ? loadingBtn() : btn(t('continue'), 'submit')}`,

  levels: () => `
    <h1>${t('choose')}</h1>
    <p class="muted">${t('done', data.passed.length)}</p>
    ${[1, 2, 3, 4].map((n) => {
      const open = levelOpen(n);
      const status = levelPassed(n) ? t('finished') : open ? t('open') : t('locked');
      return `<button class="row ${!open ? 'locked' : levelPassed(n) ? '' : 'current'}" style="min-height:88px" data-do="level" data-v="${n}">
        <span class="box">${icon(!open ? 'lock' : levelPassed(n) ? 'done' : 'play')}</span>
        <span class="fill"><span class="strong">${t('level', n)}</span><br><span class="small">${L(LEVELS[n - 1])}</span></span>
        <span class="small strong">${status}</span></button>`;
    }).join('')}
    <p class="small muted center-text">${t('unlockHint')}</p>`,

  start: () => {
    const n = round ? round.level : 1;
    return `
    <h1>${t('level', n)}</h1>
    <p class="muted">${t('messages', L(LEVELS[n - 1]))}</p>
    <div class="hero">${icon('shield')}<span class="strong">${t('check')}</span></div>
    <p>${t('rules')}</p>
    ${btn(t('howto'), 'to', 'text', 'data-v="howto"')}
    <div class="grow"></div>
    ${busy ? loadingBtn() : btn(t('startRound'), 'begin')}`;
  },

  play: () => {
    if (demo === 'nomessages') return state('inbox', t('noMsgTitle'), t('noMsgBody'), btn(t('backMap'), 'map', 'secondary') + btn(t('retryLevel'), 'retryDemo'));
    if (demo === 'msgerror') return state('cloudoff', t('msgErrTitle'), t('connBody'), btn(t('backMap'), 'map', 'secondary') + btn(t('tryAgain'), 'retryDemo'));
    const m = levelMessages(round.level)[round.index];
    const head = `<div class="bar" role="progressbar" aria-valuemin="1" aria-valuemax="5" aria-valuenow="${round.index + 1}"><i style="width:${(round.index + 1) * 20}%"></i></div>
      <p class="small muted">${t('count', round.index + 1)}</p>`;
    const buttons = (off) => `<div class="answers">
        <button class="answer scam" data-do="answer" data-v="scam" ${off}>${icon('cross')}${t('scam')}</button>
        <button class="answer real" data-do="answer" data-v="real" ${off}>${icon('check')}${t('real')}</button></div>`;
    if (busy) return `${head}<div class="card message"><div class="skeleton"></div></div><p class="center-text muted">${t('loadingMsg')}</p><div class="grow"></div>${buttons('disabled')}`;
    return `${head}
      <div class="hints"><span style="color:var(--error)">${t('swipeLeft')}</span><span style="color:var(--success)">${t('swipeRight')}</span></div>
      <div class="card message" id="card">${sender(m)}${messageText(m)}${m.clues.map((c) => `<p>${line(c)}</p>`).join('')}</div>
      <div class="grow"></div>
      ${buttons('')}
      <p class="small muted center-text">${t('tapHint')}</p>`;
  },

  explain: () => explanation(levelMessages(round.level)[round.index], round.answer),
  view: (id) => explanation(MESSAGES[id], null),

  summary: () => {
    const n = round.level;
    const right = round.first.filter(Boolean).length;
    const passNote = right < 3 && n < 4 ? t('needMore', n + 1) : n === 4 ? t('allDone') : t('unlocked', n + 1, L(LEVELS[n]));
    return `
    <h1>${t('complete')}</h1>
    <p class="muted">${t('level', n)} · ${L(LEVELS[n - 1])}</p>
    <div class="stats">${stat(t('score'), round.earned)}${stat(t('streak'), data.streak)}${stat(t('accuracy'), right * 20 + '%')}</div>
    <p class="strong">${t('spotted', right)}</p>
    <p class="muted">${passNote}</p>
    ${user ? '' : `<div class="note"><p>${t('guestNote')}</p>${btn(t('signup'), 'to', 'text', 'data-v="account"')}</div>`}
    <div class="grow"></div>
    <div class="actions">${btn(t('retryLevel'), 'again', 'secondary')}${btn(t('continue'), 'map')}</div>`;
  },

  saved: () => {
    const title = `<h1>${t('saved')}</h1>`;
    if (busy) return title + '<div class="skeleton"></div>'.repeat(4) + `<p class="center-text muted">${t('loadingSaved')}</p>`;
    if (demo === 'savederror') return title + state('cloudoff', t('savedErr'), t('connBody'), btn(t('tryAgain'), 'retryDemo'));
    if (!data.bookmarks.length) return title + state('bookmark', t('noSavedTitle'), t('noSavedBody'), btn(t('playRound'), 'map'));
    return title + data.bookmarks.map((id) => {
      const m = MESSAGES[id];
      return `<button class="row" data-do="to" data-v="view/${id}"><span class="box">${icon('bookmark')}</span>
        <span class="fill"><span class="strong">${L(m.title)}</span><br><span class="small muted">${m.scam ? t('scam') : t('safe')} · ${t('level', m.level)}</span></span>${icon('chevron')}</button>`;
    }).join('') + `<p class="small muted center-text">${t('savedHint')}</p>`;
  },

  board: () => {
    const head = `<h1>${t('board')}</h1><div class="segment">${['weekly', 'alltime'].map((k) => btn(t(k), 'tab', boardTab === k ? '' : 'secondary', `data-v="${k}" aria-pressed="${boardTab === k}"`)).join('')}</div>`;
    if (busy) return head + '<div class="skeleton" style="height:52px"></div>'.repeat(6) + `<p class="center-text muted">${t('loadingBoard')}</p>`;
    if (demo === 'boarderror') return head + state('cloudoff', t('boardErr'), t('connBody'), btn(t('tryAgain'), 'retryDemo'));
    if (demo === 'boardempty') return head + state('board', t('noScoresTitle'), t('noScoresBody'), btn(t('playRound'), 'map'));
    const list = PLAYERS[boardTab].map(([name, points]) => ({ name, points }));
    if (!data.hide) list.push({ name: t('you'), points: boardTab === 'weekly' ? data.week : data.points, you: true });
    list.sort((a, b) => b.points - a.points);
    return head + list.map((p, i) => `<div class="row ${p.you ? 'you' : ''}" style="min-height:52px"><b>${i + 1}</b><span class="fill ${p.you ? 'strong' : ''}">${p.name}</span><b>${t('pts', p.points)}</b></div>`).join('')
      + `<div class="grow"></div>${btn(t('playRound'), 'map')}`;
  },

  language: () => `
    <h1>${t('language')}</h1>
    <div role="radiogroup" class="actions">${['English', 'Urdu'].map((name, i) => `<button class="row ${langChoice === i ? 'selected' : ''}" role="radio" aria-checked="${langChoice === i}" data-do="pick" data-v="${i}"><span class="radio"></span><span class="strong">${name}</span></button>`).join('')}</div>
    ${btn(t('howto'), 'to', 'text', 'data-v="howto"')}
    ${btn(t('privacy'), 'to', 'text', 'data-v="privacy"')}
    <div class="grow"></div>
    ${btn(t('save'), 'saveLang')}`,

  howto: () => `
    <h1>${t('howto')}</h1>
    ${[['inbox', 'step1'], ['touch', 'step2'], ['info', 'step3']].map(([ic, k]) => `<div class="row"><span class="box">${icon(ic)}</span><span class="fill"><span class="strong">${t(k)}</span><br><span class="small muted">${t(k + 'b')}</span></span></div>`).join('')}
    <div class="grow"></div>
    ${btn(t('gotIt'), 'back')}`,

  progress: () => {
    const all = Object.values(data.stats);
    if (!all.length) return `<h1>${t('progress')}</h1>` + state('progress', t('noProgTitle'), t('noProgBody'), btn(t('playRound'), 'map'));
    const percent = (s) => Math.round((s.right / s.total) * 100) + '%';
    const total = all.reduce((a, s) => ({ right: a.right + s.right, total: a.total + s.total }), { right: 0, total: 0 });
    return `
    <h1>${t('progress')}</h1>
    <div class="stats">${stat(t('myPoints'), data.points)}${stat(t('streak'), data.streak)}${stat(t('accuracy'), percent(total))}</div>
    <h2>${t('byType')}</h2>
    ${LEVELS.map((name, i) => `<div class="row" style="min-height:52px"><span class="fill">${L(name)}</span><b class="${data.stats[i + 1] ? '' : 'muted'}">${data.stats[i + 1] ? percent(data.stats[i + 1]) : t('notPlayed')}</b></div>`).join('')}
    <div class="grow"></div>
    ${btn(t('playRound'), 'map')}`;
  },

  privacy: () => `
    <h1>${t('privacy')}</h1>
    ${['reminders', 'hide'].map((k) => `<button class="row" role="switch" aria-checked="${settings[k]}" data-do="toggle" data-v="${k}"><span class="fill"><span class="strong">${t(k)}</span><br><span class="small muted">${t(k + 'B')}</span><br><span class="small">${settings[k] ? t('on') : t('off')}</span></span><span class="switch"></span></button>`).join('')}
    <div class="grow"></div>
    ${btn(t('save'), 'saveSettings')}`
};

// One screen for both S-06 (scam) and S-07 (safe). answer is null when opened from Saved.
function explanation(m, answer) {
  const right = answer !== null && (answer === 'scam') === m.scam;
  const banner = answer === null ? '' : `<div class="banner ${right ? 'good' : 'bad'}" role="status">${icon(right ? 'check' : 'cross')}<div><div class="strong">${t(right ? 'correct' : 'notQuite')}</div><div class="small">${right ? t('points', data.streak) : t(m.scam ? 'wasScam' : 'wasReal')}</div></div></div>`;
  const marked = data.bookmarks.includes(m.id);
  let main;
  if (answer === null) main = btn(t('backSaved'), 'to', '', 'data-v="saved"');
  else if (!right) main = btn(t('tryAgain'), 'retry');
  else main = btn(t(round.index === 4 ? 'summaryBtn' : 'next'), 'next');
  return `${banner}
    <div class="card explain">${sender(m)}${messageText(m)}${m.clues.map((c, i) => `<div class="clue"><span>${line(c)}</span><span class="num">${i + 1}</span></div>`).join('')}</div>
    <h2>${t(m.scam ? 'whyScam' : 'whySafe')}</h2>
    ${m.clues.map((c, i) => `<div class="reason"><span class="num">${i + 1}</span><div><div class="strong">${L(c.title)}</div><div class="small muted">${L(c.detail)}</div></div></div>`).join('')}
    <div class="grow"></div>
    <div class="actions">${btn(t(marked ? 'bookmarked' : 'bookmark'), 'mark', 'secondary', `data-v="${m.id}" aria-pressed="${marked}"`)}${main}</div>`;
}

// ---------- Draw the page ----------
const TABS = [['levels', 'play', 'play'], ['saved', 'learn', 'learn'], ['progress', 'progress', 'progress'], ['board', 'board', 'board'], ['language', 'more', 'more']];
const SECTION = { levels: 'levels', start: 'levels', play: 'levels', explain: 'levels', view: 'saved', saved: 'saved', summary: 'progress', progress: 'progress', board: 'board', language: 'language', privacy: 'language' };

function render() {
  const [name, arg] = (location.hash.slice(1) || 'home').split('/');
  current = screens[name] ? name : 'home';
  if (((current === 'play' || current === 'explain') && !round) || (current === 'summary' && !(round && round.finished))) { location.replace('#levels'); return; }
  document.documentElement.lang = lang ? 'ur' : 'en';

  $('#top').innerHTML = current === 'home'
    ? `<button class="logo" data-do="home">${icon('shield')}ScamSense</button><div class="lang" role="group" aria-label="Language"><button data-do="lang" data-v="0" aria-pressed="${!lang}">English</button><button data-do="lang" data-v="1" aria-pressed="${!!lang}" lang="ur">اردو</button></div>`
    : `<button class="icon-btn" data-do="back" aria-label="Back">${icon('back')}</button><button class="logo center" data-do="home">${icon('shield')}ScamSense</button>`;
  $('#tabs').innerHTML = TABS.map(([route, key, ic]) => `<button data-do="to" data-v="${route}" ${SECTION[current] === route ? 'aria-current="page"' : ''}><span class="pill">${icon(ic)}</span>${t(key)}</button>`).join('');

  // App-wide states
  if (!navigator.onLine || demo === 'offline') $('#screen').innerHTML = state('wifioff', t('offTitle'), t('offBody'), btn(t('tryAgain'), 'retryDemo'));
  else if (demo === 'server') $('#screen').innerHTML = state('error', t('serverTitle'), t('serverBody'), btn(t('goHome'), 'goHomeDemo', 'secondary') + btn(t('tryAgain'), 'retryDemo'));
  else $('#screen').innerHTML = screens[current](arg);

  if (demo === 'session' && !$('#dialog').innerHTML) dialog(t('sessionTitle'), t('sessionBody'), btn(t('login'), 'relogin') + btn(t('guest'), 'guestDemo', 'secondary'));
}

// ---------- Actions ----------
const inRound = () => round && round.active && (current === 'play' || current === 'explain');

function newRound(level) { round = { level, index: 0, first: [], earned: 0, answer: null, active: false, finished: false }; }
function showMessage() { round.answer = null; go('play'); wait('play'); }

function answer(choice) {
  if (busy || current !== 'play') return;
  const m = levelMessages(round.level)[round.index];
  const right = (choice === 'scam') === m.scam;
  if (round.first[round.index] === undefined) round.first[round.index] = right; // accuracy counts the first try
  data.streak = right ? data.streak + 1 : 0;
  if (right) {
    if (data.weekId !== weekId()) { data.weekId = weekId(); data.week = 0; }
    data.points += 10; data.week += 10; round.earned += 10;
  }
  round.answer = choice;
  save();
  go('explain');
}

function finishRound() {
  const right = round.first.filter(Boolean).length;
  const s = data.stats[round.level] || { right: 0, total: 0 };
  data.stats[round.level] = { right: s.right + right, total: s.total + 5 };
  if (right >= 3 && !levelPassed(round.level)) data.passed.push(round.level); // unlock rule (FR-06): 3 of 5
  round.active = false; round.finished = true;
  save();
  go('summary');
}

const actions = {
  lang: (v) => { lang = Number(v); langChoice = lang; write(KEY + '-lang', lang ? 'ur' : 'en'); render(); },
  home: () => (inRound() ? askToLeave('home') : go('home')),
  to: (v) => {
    if (inRound()) return askToLeave(v);
    go(v);
  },
  back: () => {
    if (inRound()) return askToLeave('start');
    const parent = { account: 'home', levels: 'home', start: 'levels', view: 'saved', privacy: 'language', summary: 'levels' }[current];
    if (parent) go(parent); else if (history.length > 1) history.back(); else go('levels');
  },
  start: () => { isGuest = isGuest && !user; go(user || isGuest ? 'levels' : 'account'); },
  guest: () => { isGuest = true; go('levels'); },
  mode: (v) => { form.mode = v; form.error = false; render(); },
  submit: () => {
    const value = $('#contact').value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^03\d{9}$/.test(value);
    form.value = value; form.error = !valid;
    if (!valid) { render(); $('#contact').focus(); return; }
    wait('account', () => {
      const saved = read(KEY + '-data');
      user = { contact: value }; isGuest = false;
      // Guest points are kept when the guest signs up.
      if (data.points === 0 && saved) data = Object.assign(fresh(), saved);
      save(); form = { mode: 'signup', value: '', error: false };
      go('home');
    });
  },
  level: (v) => {
    const n = Number(v);
    if (!levelOpen(n)) return toast(t('lockedToast', n - 1, n), 'info');
    newRound(n); go('start');
  },
  begin: () => wait('start', () => { if (!round) newRound(1); newRound(round.level); round.active = true;
    round.before = { points: data.points, week: data.week, weekId: data.weekId, streak: data.streak };
    showMessage(); }),
  answer: (v) => answer(v),
  next: () => { if (round.index === 4) return finishRound(); round.index += 1; showMessage(); },
  retry: () => showMessage(),
  again: () => { newRound(round.level); go('start'); },
  map: () => { demo = null; go('levels'); },
  mark: (v) => {
    const id = Number(v);
    const had = data.bookmarks.includes(id);
    data.bookmarks = had ? data.bookmarks.filter((x) => x !== id) : [id, ...data.bookmarks];
    save(); render(); toast(t(had ? 'removedToast' : 'savedToast'));
  },
  tab: (v) => { boardTab = v; wait('board'); },
  pick: (v) => { langChoice = Number(v); render(); },
  saveLang: () => {
    lang = langChoice; write(KEY + '-lang', lang ? 'ur' : 'en');
    render(); toast(t('langSaved'));
    setTimeout(() => { if (current === 'language') go('home'); }, 1200);
  },
  toggle: (v) => { settings[v] = !settings[v]; render(); },
  saveSettings: async () => {
    data.hide = settings.hide; data.reminders = settings.reminders;
    if (data.reminders) {
      const permission = 'Notification' in window ? await Notification.requestPermission() : 'denied';
      if (permission !== 'granted') {
        data.reminders = false; settings.reminders = false; save(); render();
        return dialog(t('notifTitle'), t('notifBody'), btn(t('ok'), 'close') + btn(t('notNow'), 'close', 'secondary'));
      }
    }
    save(); toast(t('settingsSaved'));
  },
  close: () => closeDialog(),
  leave: () => { closeDialog(); Object.assign(data, round.before); const level = round.level; newRound(level); go(leaveTarget); },
  retryDemo: () => { demo = null; render(); },
  goHomeDemo: () => { demo = null; go('home'); },
  relogin: () => { demo = null; closeDialog(); user = null; go('account'); },
  guestDemo: () => { demo = null; closeDialog(); user = null; data = fresh(); isGuest = true; go('levels'); }
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-do]');
  if (el && !el.disabled) actions[el.dataset.do](el.dataset.v);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && demo !== 'session') closeDialog();
  if (e.key === 'Enter' && e.target.id === 'contact') actions.submit();
});

// Swipe: left means Scam, right means Real. 80 px is needed, to avoid accidental swipes.
let startX = null;
document.addEventListener('pointerdown', (e) => { startX = e.target.closest('#card') ? e.clientX : null; });
document.addEventListener('pointermove', (e) => { if (startX !== null) $('#card').style.transform = `translateX(${e.clientX - startX}px)`; });
document.addEventListener('pointerup', (e) => {
  if (startX === null) return;
  const moved = e.clientX - startX; startX = null;
  if (Math.abs(moved) > 80) answer(moved < 0 ? 'scam' : 'real');
  else if ($('#card')) $('#card').style.transform = '';
});
document.addEventListener('pointercancel', () => { startX = null; if ($('#card')) $('#card').style.transform = ''; });

window.addEventListener('hashchange', () => {
  const next = location.hash.slice(1).split('/')[0] || 'home';
  // The phone's own Back button during a round also asks before leaving.
  if (round && round.active && (current === 'play' || current === 'explain') && next !== 'play' && next !== 'explain') {
    history.pushState(null, '', '#' + current);
    return askToLeave(next);
  }
  if (busy !== next) busy = '';
  closeDialog(); $('#toast').innerHTML = '';
  if (next === 'language') langChoice = lang;
  if (next === 'privacy') settings = { reminders: data.reminders, hide: data.hide };
  if (next === 'saved' || next === 'board') { current = next; wait(next); } else render();
  $('#screen').scrollTop = 0;
});
window.addEventListener('online', render);
window.addEventListener('offline', render);

settings = { reminders: data.reminders, hide: data.hide };
render();
