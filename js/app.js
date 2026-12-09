/* ==========================================================================
   FarmaTrace – web prototype
   Plain JavaScript single-page app with hash routing (#/login, #/home, ...).
   All data is simulated and kept in memory while the page is open.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Icons (inline SVG, stroke based)
     ------------------------------------------------------------------------ */
  const ICONS = {
    'check': '<polyline points="20 6 9 17 4 12"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'check-badge': '<circle cx="12" cy="12" r="11" fill="currentColor" stroke="none"/><polyline points="7 12.5 10.5 16 17 9" stroke="#fff"/>',
    'arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    'home': '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    'wifi': '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
    'wifi-off': '<line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    'inbox': '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    'waves': '<path d="M2 15c2-1.5 3-1.5 5 0s3 1.5 5 0 3-1.5 5 0 3 1.5 5 0"/><path d="M2 20c2-1.5 3-1.5 5 0s3 1.5 5 0 3-1.5 5 0 3 1.5 5 0"/><path d="M8 4v6M12 4v6M16 4v6"/>',
    'search-check': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><polyline points="7.5 11 10 13.5 14.5 9"/>',
    'box': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    'autoclave': '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="13" r="4"/><line x1="7" y1="6.5" x2="7.01" y2="6.5"/>',
    'unlock': '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    'lock': '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    'cart': '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    'scan': '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'undo': '<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',
    'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    'grid': '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    'list': '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    'octagon-x': '<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    'columns': '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'alert-triangle': '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'help-circle': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'search': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    'mail': '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    'backspace': '<path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/>',
    'keypad': '<g fill="currentColor" stroke="none"><circle cx="5" cy="5" r="1.8"/><circle cx="12" cy="5" r="1.8"/><circle cx="19" cy="5" r="1.8"/><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/><circle cx="5" cy="19" r="1.8"/><circle cx="12" cy="19" r="1.8"/><circle cx="19" cy="19" r="1.8"/></g>',
    'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    'bell': '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    'tool': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'
  };

  function icon(name, size, sw) {
    size = size || 24;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
      (sw || 2.4) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  }

  const BADGE_ILLO =
    '<svg width="170" height="116" viewBox="0 0 170 116" aria-hidden="true" focusable="false">' +
    '<path d="M6 92 l30 -8 l14 12 l-10 14 l-30 -2 z" fill="#d4d4d8" stroke="#0b0f19" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="26" y="26" width="58" height="76" rx="7" fill="#fff" stroke="#0b0f19" stroke-width="4"/>' +
    '<rect x="46" y="16" width="18" height="12" rx="3" fill="#0b0f19"/>' +
    '<circle cx="55" cy="54" r="10" fill="#0b0f19"/>' +
    '<path d="M37 88 a18 14 0 0 1 36 0 z" fill="#0b0f19"/>' +
    '<rect x="104" y="6" width="58" height="104" rx="9" fill="#0b0f19"/>' +
    '<rect x="115" y="18" width="36" height="26" rx="4" fill="#fff"/>' +
    '<polyline points="123 31 130 37 143 24" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M115 72 q18 -16 36 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M120 81 q13 -11 26 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
    '</svg>';

  const SCANNER_ILLO =
    '<svg class="scanner-illo" width="124" height="76" viewBox="0 0 124 76" aria-hidden="true" focusable="false">' +
    '<rect x="4" y="4" width="116" height="68" rx="4" fill="#fff" stroke="#0b0f19" stroke-width="4"/>' +
    '<path d="M4 18 V4 H18 M106 4 H120 V18 M120 58 V72 H106 M18 72 H4 V58" fill="none" stroke="#0b0f19" stroke-width="7"/>' +
    '<line x1="20" y1="38" x2="104" y2="38" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>' +
    '</svg>';

  /* ------------------------------------------------------------------------
     Simulated data
     ------------------------------------------------------------------------ */
  const PEOPLE = {
    technician: { name: 'Lucía Moreno', role: 'Technician', icon: 'waves', desc: 'CSSD · receives and prepares trays' },
    nurse:      { name: 'Javier Ortega', role: 'OR Nurse',  icon: 'scan',  desc: 'Operating room · checks and links trays' },
    supervisor: { name: 'Marta Gil',    role: 'Supervisor', icon: 'grid',  desc: 'CSSD · releases loads and manages recalls' }
  };

  const TILES = {
    technician: [
      { key: 'intake',       label: 'Intake (Dirty Area)',     icon: 'inbox',        href: '#/intake' },
      { key: 'washing',      label: 'Washing Loads',           icon: 'waves' },
      { key: 'inspection',   label: 'Inspection & Assembly',   icon: 'search-check' },
      { key: 'packaging',    label: 'Packaging & Label',       icon: 'box' },
      { key: 'sterilizer',   label: 'Sterilizer Loads',        icon: 'autoclave' },
      { key: 'load-release', label: 'Load Release',            icon: 'unlock',       href: '#/load-release' }
    ],
    nurse: [
      { key: 'schedule',     label: "Today's OR Schedule",        icon: 'calendar', href: '#/schedule' },
      { key: 'cart',         label: 'Cart Reception',             icon: 'cart' },
      { key: 'verify',       label: 'Verify Tray Before Opening', icon: 'scan',     href: '#/schedule' },
      { key: 'link',         label: 'Link Trays to Procedure',    icon: 'link' },
      { key: 'return',       label: 'Return Used Trays',          icon: 'undo' },
      { key: 'urgent',       label: 'Urgent Tray Request',        icon: 'zap',      href: '#/urgent' }
    ],
    supervisor: [
      { key: 'flow',         label: 'Live Flow Board',               icon: 'grid' },
      { key: 'queue',        label: 'Release Queue',                 icon: 'list' },
      { key: 'incidents',    label: 'Incidents & Non-conformities',  icon: 'alert-circle' },
      { key: 'recall',       label: 'Recall (Quarantine)',           icon: 'x-circle',  href: '#/recall' },
      { key: 'audit',        label: 'Audit & Reports',               icon: 'file-text' },
      { key: 'catalogue',    label: 'Tray Catalogue',                icon: 'columns' }
    ]
  };

  const state = {
    authed: false,              // badge scanned / PIN entered, person not chosen yet
    user: null,                 // chosen person: { roleKey, name, role }
    online: navigator.onLine !== false,

    intake: { phase: 'scan', received: false },
    receivedLog: [],            // trays received during this session

    loads: [
      {
        id: '16', title: 'Load #16 – Autoclave 2', shortName: 'Load #16',
        summary: 'All checks OK – ready for release', program: '134°C Surgical Instruments (18 min)', completedAt: 'Today, 14:18',
        released: false, releasedAt: null,
        checks: [
          { name: 'Cycle parameters',     status: 'ok', desc: 'Temperature 134.2°C, Pressure 2.12 bar, Holding time 18m 05s' },
          { name: 'Chemical indicator',   status: 'ok', desc: 'Type 5 integrator strip verified – uniform colour change' },
          { name: 'Biological indicator', status: 'ok', desc: 'Rapid readout spore test negative' }
        ]
      },
      {
        id: '15', title: 'Load #15 – Autoclave 1', shortName: 'Load #15',
        summary: 'Biological indicator pending', program: '134°C Implant & Orthopaedic Set', completedAt: 'Today, 13:52',
        released: false, releasedAt: null,
        checks: [
          { name: 'Cycle parameters',     status: 'ok',   desc: 'Temperature 134.1°C, Pressure 2.10 bar, Holding time 18m 00s' },
          { name: 'Chemical indicator',   status: 'ok',   desc: 'Type 5 integrator strip verified – uniform colour change' },
          { name: 'Biological indicator', status: 'warn', desc: 'Incubating in reader well #2 (11 min remaining)' }
        ]
      },
      {
        id: '13', title: 'Load #13 – Autoclave 3', shortName: 'Load #13',
        summary: 'Chemical indicator failed', program: '121°C Rubber & Heat-sensitive Goods', completedAt: 'Today, 12:40',
        released: false, releasedAt: null,
        checks: [
          { name: 'Cycle parameters',     status: 'ok',  desc: 'Temperature 121.4°C, Pressure 1.15 bar, Holding time 20m 02s' },
          { name: 'Chemical indicator',   status: 'bad', desc: 'Incomplete colour change on internal pack strip' },
          { name: 'Biological indicator', status: 'ok',  desc: 'Rapid readout spore test negative' }
        ]
      }
    ],
    selectedLoad: '16',
    pinAttempts: 0,
    releaseLocked: false,

    surgeries: [
      { id: 'or3', time: '15:30', or: 3, procedure: 'Knee arthroscopy',   surgeon: 'Dr. Patel',  validTray: '105', linkedTray: null },
      { id: 'or1', time: '16:15', or: 1, procedure: 'Gallbladder removal', surgeon: 'Dr. Romero', validTray: '118', linkedTray: null },
      { id: 'or2', time: '17:00', or: 2, procedure: 'Hernia repair',      surgeon: 'Dr. Nguyen', validTray: '122', linkedTray: null },
      { id: 'or4', time: '18:00', or: 4, procedure: 'Appendix removal',   surgeon: 'Dr. Okafor', validTray: '127', linkedTray: null }
    ],

    trays: [
      { id: '212', name: 'Basic Laparoscopy Tray', status: 'storage' },
      { id: '201', name: 'Basic Laparoscopy Tray', status: 'sterilizing', minutes: 20 },
      { id: '105', name: 'Basic Laparoscopy Tray', status: 'linkable' },  // listed only while linked to a surgery
      { id: '301', name: 'Knee Arthroscopy Tray',  status: 'storage' },
      { id: '318', name: 'Hernia Repair Tray',     status: 'storage' },
      { id: '412', name: 'Appendectomy Tray',      status: 'sterilizing', minutes: 35 }
    ],
    urgent: { query: 'Basic Laparoscopy Tray', selected: null, room: 3, message: null, notified: {}, back: '#/home' },

    recall: { reportSaved: false }
  };

  const CORRECT_RELEASE_PIN = '1234';
  const MAX_PIN_ATTEMPTS = 3;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  let announceTimer = null;
  function announce(msg, assertive) {
    const el = document.getElementById(assertive ? 'announcerAlert' : 'announcer');
    el.textContent = '';
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => { el.textContent = msg; }, 80);
  }

  function surgeryById(id) { return state.surgeries.find((s) => s.id === id); }
  function loadById(id) { return state.loads.find((l) => l.id === id); }
  function surgeryLabel(s) { return 'OR ' + s.or + ' · ' + s.time + ' · ' + s.procedure; }
  function isNarrow() { return window.matchMedia('(max-width: 860px)').matches; }

  function statusIcon(status) {
    return status === 'ok' ? 'check' : status === 'warn' ? 'clock' : 'x-circle';
  }
  function statusWord(status) {
    return status === 'ok' ? 'OK' : status === 'warn' ? 'pending' : 'failed';
  }

  /* ------------------------------------------------------------------------
     Keypad markup (shared by login, release PIN and tray code)
     ------------------------------------------------------------------------ */
  function keypadHTML(targetId, label, layout) {
    const k = (d) => '<button type="button" class="key" data-key="' + d + '">' + d + '</button>';
    const back = '<button type="button" class="key" data-key="back" aria-label="Delete last digit">' + icon('backspace', 26, 2.2) + '</button>';
    const clear = '<button type="button" class="key key-sm" data-key="clear">Clear</button>';
    let keys;
    if (layout === 'wide') {
      keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map(k).join('') + back + clear;
    } else {
      keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(k).join('') + clear + k('0') + back;
    }
    return '<div class="keypad' + (layout === 'wide' ? ' keypad-wide' : '') + '" role="group" aria-label="' + esc(label) +
      '" data-keypad-for="' + targetId + '">' + keys + '</div>';
  }

  /* ------------------------------------------------------------------------
     Views
     Each view returns { title, back, html, focus?, mainClass? }
     ------------------------------------------------------------------------ */
  function viewLogin() {
    return {
      noHeader: true,
      title: 'Sign in',
      html:
        '<div class="login-header">' +
          '<div class="brand"><span class="brand-logo">' + icon('check', 24, 3) + '</span>FarmaTrace</div>' +
          '<div class="clock" id="clock" aria-label="Current time">' + clockText() + '</div>' +
        '</div>' +
        '<div class="login">' +
          '<section class="login-badge" aria-labelledby="pageTitle">' +
            BADGE_ILLO +
            '<h1 id="pageTitle" tabindex="-1">Scan your ID badge to log in</h1>' +
            '<p class="hint">Hold your badge close to the scanner.</p>' +
            '<button type="button" class="btn btn-lg" data-action="badge">Demo: simulate badge scan</button>' +
          '</section>' +
          '<section class="login-pin" aria-label="Sign in with PIN">' +
            '<form id="loginForm" novalidate>' +
              '<label for="loginPin">Or enter your 4-digit PIN</label>' +
              '<input id="loginPin" class="pin-input" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="○○○○" aria-describedby="loginPinHelp">' +
              '<p id="loginPinHelp" class="hint">Demo: any 4 digits work.</p>' +
              keypadHTML('loginPin', 'PIN keypad') +
              '<button type="submit" id="loginSubmit" class="btn btn-dark btn-lg btn-block" disabled>' + icon('check') + 'Sign In</button>' +
            '</form>' +
          '</section>' +
        '</div>'
    };
  }

  function viewSignedIn() {
    return {
      title: 'Signed in',
      back: { href: '#/choose-role' },
      html:
        '<div class="page signed-in">' +
          '<div class="circle-icon">' + icon('check', 44, 3) + '</div>' +
          '<h2 class="big-title" id="signedInAs">Signed in as ' + esc(state.user.name) + '</h2>' +
          '<p class="hint">' + esc(state.user.role) + '</p>' +
          '<a class="btn-link" href="#/choose-role" id="notYou">Not you?</a>' +
          '<a class="btn btn-dark btn-xl btn-block" href="#/home" id="continueBtn">Continue</a>' +
        '</div>',
      focus: '#continueBtn',
      announce: 'Signed in as ' + state.user.name + ', ' + state.user.role + '.'
    };
  }

  function viewChooseRole() {
    const cards = Object.keys(PEOPLE).map((key) => {
      const p = PEOPLE[key];
      return '<button type="button" class="role-card" data-action="choose-role" data-role="' + key + '" id="role-' + key + '">' +
        '<span class="tile-icon">' + icon(p.icon) + '</span>' +
        '<span class="r-role">' + esc(p.role) + '</span>' +
        '<span class="r-name">' + esc(p.name) + '</span>' +
        '<span class="r-desc">' + esc(p.desc) + '</span>' +
      '</button>';
    }).join('');
    return {
      title: 'Demo: choose role',
      back: { href: '#/login' },
      noHome: true,                       // no home screen until a person is chosen
      html:
        '<div class="page">' +
          '<p>This step is only for the demo. Tap who you want to be.</p>' +
          '<div class="role-grid">' + cards + '</div>' +
        '</div>'
    };
  }

  function viewHome() {
    const tiles = TILES[state.user.roleKey].map((t, i) =>
      '<li style="display:contents"><a class="tile" href="' + (t.href || '#/soon/' + t.key) + '" aria-keyshortcuts="' + (i + 1) + '">' +
        '<span class="tile-icon">' + icon(t.icon) + '</span>' +
        '<span class="tile-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="tile-label"><span class="sr-only">' + (i + 1) + '. </span>' + esc(t.label) + '</span>' +
      '</a></li>'
    ).join('');
    return {
      title: 'FarmaTrace Home',
      back: { href: '#/signed-in' },
      isHome: true,
      html:
        '<div class="page">' +
          '<ul class="tile-grid" role="list" aria-label="Main options">' + tiles + '</ul>' +
          '<p class="hint">Tip: press keys 1 to 6 to open an option.</p>' +
        '</div>'
    };
  }

  function viewSoon(params) {
    const all = [].concat(TILES.technician, TILES.nurse, TILES.supervisor);
    const tile = all.find((t) => t.key === params[0]);
    const label = tile ? tile.label : 'Coming soon';
    return {
      title: label,
      back: { href: '#/home' },
      html:
        '<div class="page page-narrow center">' +
          '<div class="circle-icon">' + icon('tool', 40) + '</div>' +
          '<h2 style="font-size:1.8rem;font-weight:900">Coming soon</h2>' +
          '<p>“' + esc(label) + '” is not part of this prototype yet.</p>' +
          '<a class="btn btn-dark btn-lg" href="#/home" id="soonBack">' + icon('arrow-left') + 'Back</a>' +
        '</div>'
    };
  }

  /* ---- Task A: Intake --------------------------------------------------- */
  function viewIntake() {
    const s = state.intake;
    if (s.phase === 'scan') {
      return {
        title: 'Scan a tray',
        back: { href: '#/home' },
        html:
          '<div class="page page-narrow center" style="justify-content:center">' +
            SCANNER_ILLO +
            '<h2 style="font-size:1.3rem;font-weight:800">Hold the tray code near the scanner</h2>' +
            '<div class="scan-actions">' +
              '<button type="button" class="btn btn-dark btn-xl" data-action="intake-scan" id="intakeScan">' + icon('scan', 28) + 'Simulate scan</button>' +
              '<button type="button" class="btn btn-lg" data-action="open-code" id="intakeCode">' + icon('list') + 'Code can’t be read</button>' +
            '</div>' +
          '</div>'
      };
    }
    const received = s.received;
    return {
      title: 'Intake: Scan a tray',
      back: { href: '#/home' },
      html:
        '<div class="page page-narrow">' +
          '<section class="card" aria-labelledby="trayTitle">' +
            '<h2 id="trayTitle" class="tray-title" tabindex="-1">Tray #4052: General Surgery</h2>' +
            '<p>Origin: Operating Room 3</p>' +
            '<p class="st st-warn" style="margin-top:0.4rem">' + icon('alert-circle', 22) + '31/32 instruments checked</p>' +
            '<div class="progress" role="progressbar" aria-label="Instruments checked" aria-valuemin="0" aria-valuemax="32" aria-valuenow="31" aria-valuetext="31 of 32 instruments checked"><span style="width:96.875%"></span></div>' +
          '</section>' +
          '<div class="banner banner-warn-solid">' + icon('alert-triangle', 30) +
            '<span>Warning: OR reported 1 missing instrument (Kelly forceps)</span></div>' +
          (received
            ? '<div class="banner banner-ok-solid banner-lg" id="receivedBanner" tabindex="-1">' + icon('check', 34, 3) +
                '<div><div>Tray #4052 received – 31/32 instruments. Scan the next tray.</div>' +
                '<div class="sub">' + icon('alert-triangle', 18) + 'The missing instrument is recorded: Kelly forceps.</div>' +
                '<button type="button" class="btn" data-action="intake-next" id="intakeNext">' + icon('scan') + 'Scan next tray</button></div>' +
              '</div>'
            : '') +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-lg" data-action="open-code" id="intakeCode2">' + icon('keypad', 22) + 'Code can’t be read</button>' +
            '<button type="button" class="btn btn-dark btn-lg" data-action="intake-confirm" id="intakeConfirm"' +
              (received ? ' disabled aria-describedby="receivedNote"' : '') + '>' + icon('check') + 'Confirm with 31/32 &amp; Receive Tray</button>' +
          '</div>' +
          (received ? '<p id="receivedNote" class="hint">This tray is already received. Press “Scan next tray” to continue.</p>' : '') +
        '</div>'
    };
  }

  /* ---- Task C: Load Release (adapted from reference load-release.html) --- */
  function loadBadge(load) {
    if (load.released) return { cls: 'dot-ok', icon: 'shield-check', text: 'Released', st: 'st-ok' };
    const st = load.checks.some((c) => c.status === 'bad') ? 'bad' : load.checks.some((c) => c.status === 'warn') ? 'warn' : 'ok';
    return {
      cls: 'dot-' + st,
      icon: st === 'ok' ? 'check' : st === 'warn' ? 'clock' : 'x-circle',
      text: load.summary,
      st: 'st-' + st
    };
  }

  function viewLoadRelease() {
    const list = state.loads.map((load) => {
      const b = loadBadge(load);
      const sel = load.id === state.selectedLoad;
      return '<li><button type="button" class="load-card" id="load-btn-' + load.id + '" data-action="select-load" data-id="' + load.id + '" aria-pressed="' + sel + '">' +
        '<span class="dot-icon ' + b.cls + '">' + icon(b.icon, 22, 2.8) + '</span>' +
        '<span><span class="lc-title">' + esc(load.title) + '</span><span class="lc-sub">' + esc(b.text) + '</span></span>' +
      '</button></li>';
    }).join('');

    return {
      title: 'Finished Sterilizer Loads',
      back: { href: '#/home' },
      html:
        '<div class="page"><div class="lr-layout">' +
          '<section aria-labelledby="lrListTitle">' +
            '<h2 id="lrListTitle" class="lr-list-title">Choose a finished load</h2>' +
            '<ul class="loads-list">' + list + '</ul>' +
          '</section>' +
          '<section class="card lr-detail" aria-labelledby="lrDetailTitle" id="lrDetail">' + loadDetailHTML() + '</section>' +
        '</div></div>'
    };
  }

  function loadDetailHTML() {
    const load = loadById(state.selectedLoad);
    if (load.released) {
      return '<div class="released-panel">' + icon('check', 64, 3) +
        '<h2 id="lrDetailTitle" tabindex="-1">' + esc(load.shortName) + ' released</h2>' +
        '<p>The sterile trays are ready to use.</p>' +
        '<p style="font-size:0.95rem">Released by Lucía Moreno at ' + esc(load.releasedAt) + '.</p>' +
      '</div>';
    }

    const checks = load.checks.map((c) =>
      '<li class="check-item ' + c.status + '">' + icon(statusIcon(c.status), 24, 2.8) +
        '<span><span class="c-name">' + esc(c.name) + ' ' + statusWord(c.status) + '</span>' +
        '<span class="c-desc">' + esc(c.desc) + '</span></span></li>'
    ).join('');

    const failed = load.checks.find((c) => c.status === 'bad');
    const pending = load.checks.find((c) => c.status === 'warn');
    let box;
    const lockedBtn = '<button type="button" class="btn btn-ok btn-lg btn-block" disabled aria-describedby="releaseWhy">' + icon('lock') + 'Release load</button>';

    if (failed) {
      box = '<p class="st st-bad" id="releaseWhy">' + icon('x-circle', 22) + 'This load cannot be released because a check failed (' + esc(failed.name.toLowerCase()) + ').</p>' + lockedBtn;
    } else if (pending) {
      box = '<p class="st st-warn" id="releaseWhy">' + icon('clock', 22) + 'This load cannot be released until the ' + esc(pending.name.toLowerCase()) + ' is ready.</p>' + lockedBtn;
    } else if (state.releaseLocked) {
      box = '<div class="banner banner-bad" id="releaseWhy">' + icon('lock', 26) +
        '<div>Release locked, contact the supervisor<div class="sub">3 incorrect PIN attempts.</div></div></div>' + lockedBtn;
    } else {
      const left = MAX_PIN_ATTEMPTS - state.pinAttempts;
      box =
        '<form id="releaseForm" class="pin-row" novalidate>' +
          '<label for="relPin">Enter your 4-digit PIN</label>' +
          '<input id="relPin" class="pin-input" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="○○○○" aria-describedby="relPinHelp relPinError">' +
          '<p id="relPinHelp" class="hint">Demo PIN: 1234. ' + left + ' ' + (left === 1 ? 'attempt' : 'attempts') + ' left.</p>' +
          '<p id="relPinError" class="field-error"></p>' +
          keypadHTML('relPin', 'PIN keypad', 'wide') +
          '<button type="submit" class="btn btn-ok btn-lg btn-block" id="releaseBtn">' + icon('unlock') + 'Release load</button>' +
        '</form>';
    }

    return '<div>' +
        '<h2 id="lrDetailTitle" tabindex="-1">' + esc(load.title) + '</h2>' +
        '<p class="lr-meta">Program: ' + esc(load.program) + ' · Completed: ' + esc(load.completedAt) + '</p>' +
      '</div>' +
      '<h3 class="sr-only">Sterilization checks</h3>' +
      '<ul class="checks-list">' + checks + '</ul>' +
      '<div class="release-box">' + box + '</div>';
  }

  /* ---- Task B: OR schedule & verification ------------------------------- */
  function trayStatusInline(s) {
    return s.linkedTray
      ? '<span class="st st-ok">' + icon('check-circle', 22) + 'Tray #' + esc(s.linkedTray) + ' linked</span>'
      : '<span class="st st-warn">' + icon('alert-triangle', 22) + 'No tray linked</span>';
  }

  function viewSchedule() {
    const items = state.surgeries.map((s) =>
      '<li><a class="sched-item" href="#/verify/' + s.id + '" id="sched-' + s.id + '">' +
        '<span class="sched-time">' + s.time + '</span>' +
        '<span class="sched-main"><span class="sched-proc">OR ' + s.or + ' · ' + esc(s.procedure) + '</span>' +
        '<span class="sched-doc">' + esc(s.surgeon) + '</span></span>' +
        trayStatusInline(s) +
      '</a></li>'
    ).join('');
    return {
      title: "Today's OR Schedule",
      back: { href: '#/home' },
      html:
        '<div class="page">' +
          '<p class="hint">Tap a surgery to check its trays.</p>' +
          '<ul class="sched-list">' + items + '</ul>' +
        '</div>'
    };
  }

  function viewVerify(params) {
    const s = surgeryById(params[0]);
    if (!s) return { redirect: '#/schedule' };
    const sub = params[1];
    if (sub === 'safe') return viewSafe(s);
    if (sub === 'recalled') return viewRecalled(s);
    if (sub === 'linked') return viewLinked(s);

    return {
      title: 'Scan tray before opening',
      back: { href: '#/schedule' },
      html:
        '<div class="page page-narrow center">' +
          '<p class="pill-for">For: ' + esc(surgeryLabel(s)) + '</p>' +
          (s.linkedTray ? '<p class="st st-ok">' + icon('check-circle', 22) + 'Tray #' + esc(s.linkedTray) + ' is already linked to this surgery.</p>' : '') +
          SCANNER_ILLO +
          '<h2 style="font-size:1.3rem;font-weight:800">Scan the tray code on the package</h2>' +
          '<p class="hint">Demo buttons: pick what the scanner will find.</p>' +
          '<div class="scan-actions">' +
            '<button type="button" class="btn btn-ok btn-xl" data-action="go" data-href="#/verify/' + s.id + '/safe" id="scanValid">' + icon('check', 28, 3) + 'Simulate scan – valid tray</button>' +
            '<button type="button" class="btn btn-bad btn-xl" data-action="go" data-href="#/verify/' + s.id + '/recalled" id="scanRecalled">' + icon('x-circle', 28) + 'Simulate scan – recalled tray</button>' +
          '</div>' +
        '</div>'
    };
  }

  function viewSafe(s) {
    return {
      title: 'Tray verification',
      back: { href: '#/verify/' + s.id },
      focus: '#resultTitle',
      announce: 'Tray #' + s.validTray + ': safe to open. Sterilization released. Not expired, valid until December 2026. Matches OR ' + s.or + ' surgery.',
      html:
        '<div class="result result-safe">' +
          '<div class="result-inner">' +
            '<div class="result-badge">' + icon('check', 44, 3.2) + '</div>' +
            '<h2 class="result-title" id="resultTitle" tabindex="-1">SAFE TO OPEN</h2>' +
            '<p style="font-weight:700">Tray #' + esc(s.validTray) + ' · For ' + esc(surgeryLabel(s)) + '</p>' +
            '<div class="result-card"><ul>' +
              '<li>' + icon('check-badge', 28, 2.8) + 'Sterilization released</li>' +
              '<li>' + icon('check-badge', 28, 2.8) + 'Not expired – valid until Dec 2026</li>' +
              '<li>' + icon('check-badge', 28, 2.8) + 'Matches OR ' + s.or + ' surgery</li>' +
            '</ul></div>' +
          '</div>' +
          '<div class="result-action">' +
            '<button type="button" class="btn btn-on-color" data-action="link-tray" data-id="' + s.id + '">' + icon('check', 26, 3) + 'Package checked – Link to surgery</button>' +
          '</div>' +
        '</div>'
    };
  }

  function viewRecalled(s) {
    return {
      title: 'Tray verification',
      back: { href: '#/verify/' + s.id },
      focus: '#resultTitle',
      announce: 'Tray recalled: Biological test failed for Load #14. Return to CSSD immediately.',
      html:
        '<div class="result result-stop">' +
          '<div class="result-inner">' +
            '<div class="result-badge">' + icon('octagon-x', 44, 2.6) + '</div>' +
            '<h2 class="result-title" id="resultTitle" tabindex="-1">DO NOT OPEN</h2>' +
            '<div class="result-card">' +
              '<p class="lead"><strong>Tray recalled:</strong> Biological test failed for Load #14. Return to CSSD immediately.</p>' +
              '<button type="button" class="btn-link" data-action="toggle-why" aria-expanded="false" aria-controls="whyText" id="whyBtn">' +
                icon('help-circle', 22) + 'Why am I seeing this?</button>' +
              '<p id="whyText" class="why" hidden>A test on this sterilizer load found that germs may still be alive. Items from this load may not be safe for patients, so the tray must go back to CSSD.</p>' +
            '</div>' +
          '</div>' +
          '<div class="result-action">' +
            '<button type="button" class="btn btn-on-color" data-action="urgent-from" data-id="' + s.id + '">' + icon('alert-triangle', 26) + 'Request Urgent Replacement Tray</button>' +
          '</div>' +
        '</div>'
    };
  }

  function viewLinked(s) {
    if (!s.linkedTray) return { redirect: '#/verify/' + s.id };
    return {
      title: 'OR ' + s.or + ' · ' + s.time,
      back: { href: '#/schedule', label: 'Schedule' },
      focus: '#linkedBanner',
      html:
        '<div class="page page-narrow">' +
          '<section class="card"><h2 style="font-size:1.6rem;font-weight:900">' + esc(s.procedure) + '</h2><p>' + esc(s.surgeon) + '</p></section>' +
          '<div class="banner banner-ok-solid banner-lg" id="linkedBanner" tabindex="-1">' + icon('check', 34, 3) +
            '<span>Tray #' + esc(s.linkedTray) + ' is linked to this surgery</span></div>' +
          '<div class="btn-row" style="margin-top:auto">' +
            '<a class="btn btn-lg" href="#/verify/' + s.id + '">' + icon('scan') + 'Scan another tray</a>' +
            '<a class="btn btn-dark btn-lg" href="#/schedule">' + icon('calendar') + 'Back to schedule</a>' +
          '</div>' +
        '</div>'
    };
  }

  /* ---- Urgent tray request --------------------------------------------- */
  function trayVisible(t) {
    if (t.status !== 'linkable') return true;
    return state.surgeries.some((s) => s.linkedTray === t.id);
  }

  function trayInfo(t) {
    if (t.status === 'linkable') {
      const s = state.surgeries.find((x) => x.linkedTray === t.id);
      return { available: false, statusText: 'In use – OR ' + s.or, avail: 'Not available', st: 'st-bad', icon: 'lock' };
    }
    if (t.requestedTo) {
      return { available: false, statusText: 'Requested – on its way to Operating Room ' + t.requestedTo, avail: 'Not available', st: 'st-warn', icon: 'clock' };
    }
    if (t.status === 'sterilizing') {
      return { available: false, statusText: 'Sterilizing (' + t.minutes + ' min remaining)', avail: 'Not available yet', st: 'st-warn', icon: 'clock' };
    }
    return { available: true, statusText: 'In sterile storage', avail: 'Available', st: 'st-ok', icon: 'check-circle' };
  }

  function urgentMatches() {
    const q = state.urgent.query.trim().toLowerCase();
    if (!q) return [];
    return state.trays.filter((t) => trayVisible(t) && (t.name.toLowerCase().includes(q) || ('#' + t.id).includes(q) || t.id === q));
  }

  function viewUrgent() {
    const rooms = [1, 2, 3, 4].map((n) =>
      '<option value="' + n + '"' + (n === state.urgent.room ? ' selected' : '') + '>Operating Room ' + n + '</option>').join('');
    return {
      title: 'Urgent Tray Request',
      back: { href: state.urgent.back },
      html:
        '<div class="page page-narrow">' +
          '<div>' +
            '<label class="field-label" for="trayQuery">Search tray type</label>' +
            '<div class="search-field">' + icon('search', 26) +
              '<input id="trayQuery" type="search" autocomplete="off" value="' + esc(state.urgent.query) + '" aria-describedby="resultCount">' +
            '</div>' +
          '</div>' +
          '<div id="urgentMsg">' + urgentMsgHTML() + '</div>' +
          '<div id="urgentResults">' + urgentResultsHTML() + '</div>' +
          '<div>' +
            '<label class="field-label" for="sendTo">Send to</label>' +
            '<select id="sendTo" class="select">' + rooms + '</select>' +
          '</div>' +
          '<button type="button" class="btn btn-dark btn-xl btn-block" data-action="urgent-request" id="requestBtn"' +
            (state.urgent.selected ? '' : ' disabled aria-describedby="requestHint"') + '>' + icon('zap', 28) + 'Request Priority – Immediate</button>' +
          '<p id="requestHint" class="hint"' + (state.urgent.selected ? ' hidden' : '') + '>Select an available tray first.</p>' +
        '</div>'
    };
  }

  function urgentResultsHTML() {
    const q = state.urgent.query.trim();
    const matches = urgentMatches();
    if (state.urgent.selected && !matches.some((t) => t.id === state.urgent.selected && trayInfo(t).available)) {
      state.urgent.selected = null;
    }
    let html;
    if (!q) {
      html = '<p id="resultCount" class="hint">Type a tray name to search.</p>';
    } else if (!matches.length) {
      html = '<p id="resultCount" class="hint">0 results for “' + esc(q) + '”</p>' +
        '<div class="banner banner-warn">' + icon('alert-triangle', 26) + '<span>No trays found. Check the name and try again.</span></div>';
    } else {
      const opts = matches.map((t) => {
        const info = trayInfo(t);
        const sel = state.urgent.selected === t.id;
        return '<li><label class="result-opt' + (info.available ? '' : ' unavailable') + (sel ? ' selected' : '') + '" for="opt-' + t.id + '">' +
          '<input type="radio" name="urgentTray" id="opt-' + t.id + '" value="' + t.id + '"' + (sel ? ' checked' : '') + (info.available ? '' : ' disabled') + '>' +
          '<span class="ro-main">' +
            '<span class="ro-title">Tray #' + t.id + '</span>' +
            '<span class="ro-status">' + esc(t.name) + ' · Status: ' + esc(info.statusText) + '</span>' +
            '<span class="st ' + info.st + '">' + icon(info.icon, 20) + info.avail + '</span>' +
          '</span>' +
        '</label></li>';
      }).join('');
      html = '<p id="resultCount" class="hint">' + matches.length + ' ' + (matches.length === 1 ? 'result' : 'results') + ' for “' + esc(q) + '”</p>' +
        '<fieldset style="border:0;min-width:0"><legend class="sr-only">Choose a tray</legend><ul class="results">' + opts + '</ul></fieldset>';

      if (!matches.some((t) => trayInfo(t).available)) {
        const key = q.toLowerCase();
        const next = matches.find((t) => t.status === 'sterilizing' && !t.requestedTo);
        html += state.urgent.notified[key]
          ? '<div class="banner banner-ok" style="margin-top:0.9rem">' + icon('check-circle', 26) +
              '<span>CSSD has been notified. They will contact Operating Room ' + state.urgent.room + ' as soon as a tray is ready.</span></div>'
          : '<div class="banner banner-warn" style="margin-top:0.9rem">' + icon('alert-triangle', 26) +
              '<div>No tray of this type is available right now.' +
              '<div class="sub" style="font-weight:600">' + (next ? 'Tray #' + next.id + ' will be ready in about ' + next.minutes + ' min. ' : '') + 'Let CSSD know so they can prioritise it.</div>' +
              '<button type="button" class="btn btn-dark" data-action="notify-cssd" id="notifyBtn">' + icon('bell') + 'Notify CSSD</button></div></div>';
      }
    }
    return html;
  }

  function urgentMsgHTML() {
    const m = state.urgent.message;
    if (!m) return '';
    return '<div class="banner banner-ok-solid banner-lg" id="urgentOk" tabindex="-1">' + icon('check', 32, 3) + '<span>' + esc(m) + '</span></div>';
  }

  function refreshUrgentResults(focusId) {
    $('#urgentResults').innerHTML = urgentResultsHTML();
    const btn = $('#requestBtn');
    const hint = $('#requestHint');
    btn.disabled = !state.urgent.selected;
    if (state.urgent.selected) { btn.removeAttribute('aria-describedby'); hint.hidden = true; }
    else { btn.setAttribute('aria-describedby', 'requestHint'); hint.hidden = false; }
    if (focusId) { const el = document.getElementById(focusId); if (el) el.focus(); }
  }

  /* ---- Recall (supervisor) --------------------------------------------- */
  function viewRecall() {
    const locs = [
      { n: 8, cls: 'bad',  title: '8 trays in Sterile Storage', st: 'st-bad',  icon: 'lock',      status: 'Automatically blocked' },
      { n: 3, cls: 'bad',  title: '3 trays in OR Transit',      st: 'st-bad',  icon: 'mail',      status: 'Blocked – alerts sent to OR tablets' },
      { n: 1, cls: 'warn', title: '1 tray opened in OR 2',      st: 'st-warn', icon: 'file-text', status: 'Incident report generated' }
    ].map((l) =>
      '<li class="loc-item"><span class="loc-num ' + l.cls + '" aria-hidden="true">' + l.n + '</span>' +
        '<span><span class="loc-title">' + l.title + '</span><span class="st loc-status ' + l.st + '">' + icon(l.icon, 18) + l.status + '</span></span></li>'
    ).join('');

    return {
      title: 'Emergency Recall Management',
      back: { href: '#/home' },
      focus: '#recallTitle',
      html:
        '<div class="recall-banner">' + icon('alert-triangle', 40) +
          '<h2 id="recallTitle" tabindex="-1">EMERGENCY RECALL INITIATED: Load #14</h2></div>' +
        '<div class="page">' +
          '<h3 style="font-size:1.2rem;font-weight:800">12 affected trays, by location</h3>' +
          '<ul class="loc-list">' + locs + '</ul>' +
          (state.recall.reportSaved
            ? '<div class="banner banner-ok" id="reportSaved">' + icon('check-circle', 26) + '<span>Report saved for the Hygiene Committee.</span></div>'
            : '') +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-dark btn-lg" data-action="export-report" id="exportBtn">' + icon('download') + 'Export Recall Report for Hygiene Committee</button>' +
            '<button type="button" class="btn btn-lg btn-dashed" disabled aria-describedby="closeHint">' + icon('lock') + 'Close Recall (Pending 1 unreturned tray)</button>' +
          '</div>' +
          '<p id="closeHint" class="hint">The recall can be closed once all 12 trays are back in CSSD.</p>' +
        '</div>'
    };
  }

  /* ------------------------------------------------------------------------
     Router
     ------------------------------------------------------------------------ */
  const ROUTES = {
    'login':        { view: viewLogin, public: true },
    'signed-in':    { view: viewSignedIn },
    // Needs only a badge scan / PIN. Arriving here (Not you?, Back) un-chooses the person.
    'choose-role':  { view: viewChooseRole, authOnly: true, enter: () => { state.user = null; } },
    'home':         { view: viewHome },
    'soon':         { view: viewSoon },
    'intake':       { view: viewIntake, role: 'technician' },
    'load-release': { view: viewLoadRelease, role: 'technician' },
    'schedule':     { view: viewSchedule, role: 'nurse' },
    'verify':       { view: viewVerify, role: 'nurse' },
    'urgent':       { view: viewUrgent, role: 'nurse', enter: enterUrgent },
    'recall':       { view: viewRecall, role: 'supervisor' }
  };

  function enterUrgent(prevHash) {
    state.urgent.message = null;
    if (!prevHash || !/^#\/verify\/[^/]+\/recalled$/.test(prevHash)) {
      state.urgent.back = '#/home';
    }
  }

  let currentHash = null;
  let firstRender = true;

  function parseHash(hash) {
    const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    return { name: parts[0] || '', params: parts.slice(1) };
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function render(opts) {
    opts = opts || {};
    const hash = location.hash || '#/login';
    const parsed = parseHash(hash);
    let route = ROUTES[parsed.name];

    if (!route) { location.replace(state.user ? '#/home' : '#/login'); return; }
    if (parsed.name === 'login' && (state.user || state.authed)) clearSession();   // visiting login signs out
    if (route.authOnly) {
      if (!state.authed) { location.replace('#/login'); return; }
    } else if (!route.public && !state.user) {
      location.replace(state.authed ? '#/choose-role' : '#/login'); return;
    }
    if (route.role && route.role !== state.user.roleKey) { location.replace('#/home'); return; }

    const routeChanged = hash !== currentHash;
    const prevHash = currentHash;
    const active = document.activeElement;
    const keepId = !routeChanged && active && active.id ? active.id : null;

    // Run before the header is drawn, so header and colour line reflect the change
    if (routeChanged && route.enter) route.enter(prevHash);

    const view = route.view(parsed.params);
    if (view.redirect) { location.replace(view.redirect); return; }

    currentHash = hash;
    document.body.dataset.role = state.user ? state.user.roleKey : '';
    renderHeader(view);

    const main = $('#main');
    main.innerHTML = view.html;
    document.title = view.title + ' – FarmaTrace';

    if (routeChanged) window.scrollTo(0, 0);

    let target = null;
    if (opts.focus) target = $(opts.focus);
    else if (keepId) target = document.getElementById(keepId);
    else if (routeChanged && !firstRender) target = $(view.focus || '#pageTitle');
    if (target) target.focus({ preventScroll: !!(target.id === 'pageTitle') });

    if (routeChanged && view.announce) announce(view.announce);
    firstRender = false;
  }

  function renderHeader(view) {
    const header = $('#appHeader');
    if (view.noHeader || !state.authed) { header.hidden = true; header.innerHTML = ''; return; }
    header.hidden = false;
    const back = view.back || { href: '#/home' };
    const who = state.user
      ? '<span class="name">' + esc(state.user.name) + '</span><span class="role">' + esc(state.user.role) + '</span>'
      : '<span class="name">No user selected</span><span class="role">Choose a role</span>';
    header.innerHTML =
      '<nav class="hdr-nav" aria-label="Screen navigation">' +
        '<div class="hdr-back"><a class="btn" href="' + back.href + '">' + icon('arrow-left', 22) + '<span>' + esc(back.label || 'Back') + '</span></a></div>' +
        '<div class="hdr-title"><h1 id="pageTitle" tabindex="-1">' + esc(view.title) + '</h1></div>' +
        (view.noHome ? '' : '<div class="hdr-home"><a class="btn" href="#/home"' + (view.isHome ? ' aria-current="page"' : '') + '>' + icon('home', 22) + '<span>Home</span></a></div>') +
      '</nav>' +
      '<div class="hdr-meta">' +
        '<div class="hdr-user">' + who + '</div>' +
        '<div class="hdr-conn">' + connHTML() + '</div>' +
        '<div class="hdr-signout"><button type="button" class="btn-link" data-action="signout" id="signOutBtn">Sign Out</button></div>' +
      '</div>';
  }

  function connHTML() {
    const on = state.online;
    const text = on ? 'Online' : 'Offline – will sync';
    return '<button type="button" class="conn ' + (on ? 'is-online' : 'is-offline') + '" id="connBtn" data-action="toggle-conn" ' +
      'aria-label="Connection: ' + text + '. Activate to simulate ' + (on ? 'going offline' : 'coming back online') + ' (demo)">' +
      icon(on ? 'wifi' : 'wifi-off', 20) + '<span>' + text + '</span></button>';
  }

  function updateConn() {
    const slot = $('.hdr-conn');
    if (!slot) return;
    const hadFocus = document.activeElement && document.activeElement.id === 'connBtn';
    slot.innerHTML = connHTML();
    if (hadFocus) $('#connBtn').focus();
  }

  /* ------------------------------------------------------------------------
     Modals (focus trap, Escape to close, background made inert)
     ------------------------------------------------------------------------ */
  let openModalEl = null;
  let modalReturnFocus = null;

  function openModal(id, focusSel) {
    openModalEl = document.getElementById(id);
    modalReturnFocus = document.activeElement;
    openModalEl.hidden = false;
    $('#main').inert = true;
    $('#appHeader').inert = true;
    const f = focusSel ? $(focusSel, openModalEl) : focusables(openModalEl)[0];
    if (f) f.focus();
  }

  function closeModal() {
    if (!openModalEl) return;
    openModalEl.hidden = true;
    openModalEl = null;
    $('#main').inert = false;
    $('#appHeader').inert = false;
    if (modalReturnFocus && document.contains(modalReturnFocus)) modalReturnFocus.focus();
    modalReturnFocus = null;
  }

  function focusables(root) {
    return $$('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter((el) => el.offsetParent !== null);
  }

  /* ------------------------------------------------------------------------
     Actions
     ------------------------------------------------------------------------ */
  // Badge scan or PIN accepted: the person is chosen on the next screen
  function signIn() {
    state.authed = true;
    state.user = null;
    announce('Badge accepted. Choose who you are.');
    go('#/choose-role');
  }

  // Forget the current person and their in-progress screens.
  // Hospital data (released loads, linked trays, requests) is shared and kept.
  function clearSession() {
    state.authed = false;
    state.user = null;
    state.intake = { phase: 'scan', received: false };
    state.urgent.selected = null;
    state.urgent.message = null;
    state.urgent.room = 3;
  }

  function openCodeModal() {
    const input = $('#codeInput');
    input.value = '';
    input.removeAttribute('aria-invalid');
    $('#codeError').innerHTML = '';
    $('#codeSubmit').disabled = true;
    openModal('codeModal', '#codeInput');
  }

  function submitCode() {
    const input = $('#codeInput');
    const code = input.value.trim();
    if (!code) return;
    if (code !== '4052') {
      input.setAttribute('aria-invalid', 'true');
      $('#codeError').innerHTML = icon('x-circle', 22) + '<span>No tray found with code ' + esc(code) + '. Check the code and try again. (Demo: try 4052.)</span>';
      announce('No tray found with code ' + code + '.', true);
      input.focus();
      return;
    }
    closeModal();
    if (state.intake.phase === 'tray' && state.intake.received) {
      announce('Tray #4052 was already received. Press Scan next tray to continue.');
      return;
    }
    state.intake = { phase: 'tray', received: false };
    render({ focus: '#trayTitle' });
    announce('Tray #4052 found: General Surgery. 31 of 32 instruments checked. Warning: 1 missing instrument.');
  }

  function submitRelease() {
    const load = loadById(state.selectedLoad);
    if (!load || load.released || state.releaseLocked) return;
    if (!load.checks.every((c) => c.status === 'ok')) return;

    const input = $('#relPin');
    const err = $('#relPinError');
    const pin = input.value;

    if (!/^\d{4}$/.test(pin)) {
      input.setAttribute('aria-invalid', 'true');
      err.innerHTML = icon('x-circle', 22) + '<span>Enter all 4 digits of your PIN.</span>';
      announce('Enter all 4 digits of your PIN.', true);
      input.focus();
      return;
    }

    if (pin !== CORRECT_RELEASE_PIN) {
      state.pinAttempts += 1;
      if (state.pinAttempts >= MAX_PIN_ATTEMPTS) {
        state.releaseLocked = true;
        render({ focus: '#lrDetailTitle' });
        announce('Release locked, contact the supervisor.', true);
        return;
      }
      const left = MAX_PIN_ATTEMPTS - state.pinAttempts;
      const msg = 'Incorrect PIN. ' + left + ' ' + (left === 1 ? 'attempt' : 'attempts') + ' left.';
      input.value = '';
      input.setAttribute('aria-invalid', 'true');
      err.innerHTML = icon('x-circle', 22) + '<span>' + msg + '</span>';
      $('#relPinHelp').textContent = 'Demo PIN: 1234. ' + left + ' ' + (left === 1 ? 'attempt' : 'attempts') + ' left.';
      announce(msg, true);
      input.focus();
      return;
    }

    state.pinAttempts = 0;
    load.released = true;
    load.releasedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    render({ focus: '#lrDetailTitle' });
    announce(load.shortName + ' released – The sterile trays are ready to use.');
  }

  function selectLoad(id, focusCard) {
    state.selectedLoad = id;
    render({ focus: focusCard ? '#load-btn-' + id : (isNarrow() ? '#lrDetailTitle' : '#load-btn-' + id) });
    const load = loadById(id);
    const b = loadBadge(load);
    announce(load.title + ' selected. ' + b.text + '.');
  }

  function handleAction(action, el, evt) {
    switch (action) {
      case 'badge':
        signIn();
        break;

      case 'choose-role': {
        const key = el.dataset.role;
        state.user = Object.assign({ roleKey: key }, PEOPLE[key]);
        go('#/signed-in');
        break;
      }

      case 'signout':
        $('#signOutText').innerHTML = state.user
          ? 'You are signed in as <strong>' + esc(state.user.name) + ' (' + esc(state.user.role) + ')</strong>.'
          : 'You have not chosen a role yet.';
        openModal('signOutModal', '[data-action="close-modal"]');
        break;

      case 'confirm-signout':
        closeModal();
        clearSession();
        announce('Signed out.');
        go('#/login');
        break;

      case 'close-modal':
        closeModal();
        break;

      case 'toggle-conn':
        state.online = !state.online;
        updateConn();
        announce(state.online ? 'Online. All changes are synced.' : 'Offline. Changes will sync when the connection returns.');
        break;

      case 'go':
        go(el.dataset.href);
        break;

      /* Intake */
      case 'intake-scan':
        state.intake = { phase: 'tray', received: false };
        render({ focus: '#trayTitle' });
        announce('Tray #4052 scanned: General Surgery. 31 of 32 instruments checked. Warning: 1 missing instrument.');
        break;

      case 'open-code':
        openCodeModal();
        break;

      case 'intake-confirm':
        if (state.intake.received) return;           // never register the same tray twice
        state.intake.received = true;
        state.receivedLog.push({ tray: '4052', at: new Date() });
        render({ focus: '#receivedBanner' });
        announce('Tray #4052 received – 31/32 instruments. Scan the next tray. The missing instrument is recorded: Kelly forceps.');
        break;

      case 'intake-next':
        state.intake = { phase: 'scan', received: false };
        render({ focus: '#intakeScan' });
        announce('Ready to scan the next tray.');
        break;

      /* Load release */
      case 'select-load':
        selectLoad(el.dataset.id, false);
        break;

      /* OR verification */
      case 'link-tray': {
        const s = surgeryById(el.dataset.id);
        s.linkedTray = s.validTray;
        go('#/verify/' + s.id + '/linked');
        break;
      }

      case 'toggle-why': {
        const open = el.getAttribute('aria-expanded') === 'true';
        el.setAttribute('aria-expanded', String(!open));
        $('#whyText').hidden = open;
        break;
      }

      case 'urgent-from': {
        const s = surgeryById(el.dataset.id);
        state.urgent.room = s.or;
        state.urgent.selected = null;
        state.urgent.back = '#/verify/' + s.id + '/recalled';
        go('#/urgent');
        break;
      }

      case 'urgent-request': {
        const id = state.urgent.selected;
        if (!id) return;
        const t = state.trays.find((x) => x.id === id);
        if (!t || !trayInfo(t).available) return;
        t.requestedTo = state.urgent.room;
        state.urgent.selected = null;
        state.urgent.message = 'Request sent. Tray #' + t.id + ' is coming to Operating Room ' + state.urgent.room + '.';
        $('#urgentMsg').innerHTML = urgentMsgHTML();
        refreshUrgentResults();
        $('#urgentOk').focus();
        break;
      }

      case 'notify-cssd':
        state.urgent.notified[state.urgent.query.trim().toLowerCase()] = true;
        refreshUrgentResults();
        announce('CSSD has been notified.');
        { const b = $('#urgentResults .banner-ok'); if (b) { b.tabIndex = -1; b.focus(); } }
        break;

      /* Recall */
      case 'export-report':
        state.recall.reportSaved = true;
        render({ focus: '#exportBtn' });
        announce('Report saved for the Hygiene Committee.');
        break;
    }
  }

  /* ------------------------------------------------------------------------
     Event wiring (delegated)
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    // Keypad keys
    const key = e.target.closest('[data-key]');
    if (key) {
      const pad = key.closest('[data-keypad-for]');
      const input = pad && document.getElementById(pad.dataset.keypadFor);
      if (input && !input.disabled) {
        const max = Number(input.getAttribute('maxlength')) || 10;
        const k = key.dataset.key;
        if (k === 'back') input.value = input.value.slice(0, -1);
        else if (k === 'clear') input.value = '';
        else if (input.value.length < max) input.value += k;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        announce(input.type === 'password'
          ? input.value.length + ' of ' + max + ' digits entered'
          : (input.value ? 'Code: ' + input.value.split('').join(' ') : 'Code empty'));
      }
      return;
    }

    // Backdrop click closes modal
    if (openModalEl && e.target === openModalEl) { closeModal(); return; }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl && !actionEl.disabled) handleAction(actionEl.dataset.action, actionEl, e);
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'loginPin' || el.id === 'relPin' || el.id === 'codeInput') {
      const max = Number(el.getAttribute('maxlength')) || 10;
      const clean = el.value.replace(/\D/g, '').slice(0, max);
      if (clean !== el.value) el.value = clean;
    }
    if (el.id === 'loginPin') {
      $('#loginSubmit').disabled = el.value.length !== 4;
    } else if (el.id === 'codeInput') {
      $('#codeSubmit').disabled = el.value.length === 0;
      el.removeAttribute('aria-invalid');
      $('#codeError').innerHTML = '';
    } else if (el.id === 'relPin') {
      el.removeAttribute('aria-invalid');
      $('#relPinError').innerHTML = '';
    } else if (el.id === 'trayQuery') {
      state.urgent.query = el.value;
      refreshUrgentResults();
      clearTimeout(viewUrgent._t);
      viewUrgent._t = setTimeout(() => { const c = $('#resultCount'); if (c) announce(c.textContent); }, 700);
    }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.name === 'urgentTray') {
      state.urgent.selected = el.value;
      state.urgent.message = null;
      $('#urgentMsg').innerHTML = '';
      refreshUrgentResults('opt-' + el.value);
    } else if (el.id === 'sendTo') {
      state.urgent.room = Number(el.value);
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    e.preventDefault();
    if (form.id === 'loginForm') {
      if (/^\d{4}$/.test($('#loginPin').value)) signIn();
    } else if (form.id === 'codeForm') {
      submitCode();
    } else if (form.id === 'releaseForm') {
      submitRelease();
    }
  });

  document.addEventListener('keydown', (e) => {
    // Modal: Escape closes, Tab stays inside
    if (openModalEl) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {
        const f = focusables(openModalEl);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }

    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'select' || tag === 'textarea';
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    // Home: keys 1–6 open the numbered options
    if (!typing && /^[1-6]$/.test(e.key) && currentHash === '#/home') {
      const tile = $$('.tile')[Number(e.key) - 1];
      if (tile) { e.preventDefault(); tile.click(); }
      return;
    }

    // Load list: arrow keys move between loads
    if (e.target.classList && e.target.classList.contains('load-card') && /^Arrow(Up|Down|Left|Right)$/.test(e.key)) {
      e.preventDefault();
      const ids = state.loads.map((l) => l.id);
      const i = ids.indexOf(e.target.dataset.id);
      const next = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? (i + 1) % ids.length : (i - 1 + ids.length) % ids.length;
      selectLoad(ids[next], true);
    }
  });

  window.addEventListener('hashchange', () => { closeModal(); render(); });
  window.addEventListener('online', () => { state.online = true; updateConn(); announce('Online. All changes are synced.'); });
  window.addEventListener('offline', () => { state.online = false; updateConn(); announce('Offline. Changes will sync when the connection returns.'); });

  function clockText() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  setInterval(() => { const c = $('#clock'); if (c) c.textContent = clockText(); }, 15000);

  // Icons used in static HTML (index.html)
  $$('[data-icon]').forEach((el) => { el.outerHTML = icon(el.dataset.icon, 26, 2.2); });

  if (!location.hash) location.replace('#/login');
  render();
})();
