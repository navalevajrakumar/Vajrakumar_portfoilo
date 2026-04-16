/* ── BOOT SEQUENCE ── */
const BL = [
  'BIOS v3.1 ... OK',
  'Initializing vSAN controller ... OK',
  'Loading ESXi kernel modules ... OK',
  'Mounting datastores [Dell vSAN] ... OK',
  'Starting vmware-hostd ... OK',
  'Connecting to vCenter Server ... OK',
  'Loading Ansible modules ... OK',
  'Starting Grafana agent ... OK',
  'Initializing portfolio engine ... OK',
  'Welcome, Vajrakumar Navale'
];
let bi = 0;
const bld = document.getElementById('blines');
const bbr = document.getElementById('bbar');
const bst = document.getElementById('bst');

function bstep() {
  if (bi < BL.length) {
    const d = document.createElement('div');
    d.className = 'bl';
    d.textContent = BL[bi];
    bld.appendChild(d);
    bbr.style.width = ((bi + 1) / BL.length * 100) + '%';
    bst.textContent = 'LOADING ' + Math.round((bi + 1) / BL.length * 100) + '%';
    bi++;
    setTimeout(bstep, 160 + Math.random() * 110);
  } else {
    bst.textContent = 'BOOT COMPLETE';
    setTimeout(() => {
      document.getElementById('boot').classList.add('gone');
      animBars();
    }, 600);
  }
}
setTimeout(bstep, 300);

/* ── FLOATING PARTICLES ── */
const pc = document.getElementById('particles');
for (let i = 0; i < 38; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + '%';
  p.style.width = p.style.height = (Math.random() > 0.6 ? '3px' : '2px');
  p.style.background = Math.random() > 0.5 ? 'var(--b)' : 'var(--g)';
  p.style.animationDuration = (9 + Math.random() * 13) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  pc.appendChild(p);
}

/* ── LIVE CLOCK ── */
function updateClock() {
  document.getElementById('nclock').textContent = new Date().toTimeString().slice(0, 8);
}
setInterval(updateClock, 1000);
updateClock();

/* ── NOC LIVE METRICS ── */
setInterval(() => {
  const temp = (67.6 + Math.random() * 2).toFixed(1) + '°F';
  const pwr  = (2.1  + Math.random() * 0.5).toFixed(2) + 'kW';
  document.getElementById('ntemp2').textContent = temp;
  document.getElementById('npwr').textContent   = pwr;
  document.getElementById('ntemp').textContent  = temp;
}, 3500);

/* ── ANIMATE SKILL BARS ── */
function animBars() {
  document.querySelectorAll('.skf').forEach(f => {
    f.style.width = (parseFloat(f.dataset.p || 0) * 100) + '%';
    setTimeout(() => f.classList.add('on'), 60);
  });
}

/* ── TOGGLE SINGLE CARD ── */
function tCard(id) {
  const c = document.getElementById(id);
  if (!c) return;
  c.classList.toggle('open');
  if (c.classList.contains('open')) {
    c.querySelectorAll('.skf:not(.on)').forEach(f => {
      f.style.width = (parseFloat(f.dataset.p || 0) * 100) + '%';
      setTimeout(() => f.classList.add('on'), 60);
    });
  }
}

/* ── TOGGLE ALL CARDS IN A RACK ── */
function tRack(i) {
  const r = document.getElementById('rack-' + i);
  const cards = r.querySelectorAll('.rc');
  const anyOpen = [...cards].some(c => c.classList.contains('open'));
  cards.forEach(c => {
    if (anyOpen) {
      c.classList.remove('open');
    } else {
      c.classList.add('open');
      c.querySelectorAll('.skf:not(.on)').forEach(f => {
        f.style.width = (parseFloat(f.dataset.p || 0) * 100) + '%';
        setTimeout(() => f.classList.add('on'), 60);
      });
    }
  });
}

/* ── NAV SCROLL TO RACK ── */
function sRack(i) {
  document.getElementById('rack-' + i).scrollIntoView({ behavior: 'smooth', block: 'center' });
  document.querySelectorAll('.ntab').forEach((t, j) => t.classList.toggle('on', j === i));
}

/* ── TOOLTIP ── */
const tte = document.getElementById('tt');
const ttt = document.getElementById('ttt');
const ttb = document.getElementById('ttb');

document.addEventListener('mousemove', e => {
  tte.style.left = Math.min(e.clientX + 14, window.innerWidth - 236) + 'px';
  tte.style.top  = (e.clientY - 52) + 'px';
});

document.querySelectorAll('[data-tip]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ttt.textContent = 'INFO';
    ttb.textContent = el.dataset.tip;
    tte.classList.add('on');
  });
  el.addEventListener('mouseleave', () => tte.classList.remove('on'));
});

/* ── MODAL DATA ── */
const MD = {
  job1: {
    t: 'ROLE-01 // ACCENTURE',
    h: `
    <div class="mst"><div class="msth">POSITION</div>
    <div class="kv"><span class="kk">TITLE</span><span class="vv b">VMware Engineer</span></div>
    <div class="kv"><span class="kk">COMPANY</span><span class="vv">Accenture</span></div>
    <div class="kv"><span class="kk">LOCATION</span><span class="vv">Bangalore, India</span></div>
    <div class="kv"><span class="kk">PERIOD</span><span class="vv g">AUG 2024 — PRESENT</span></div>
    <div class="kv"><span class="kk">STATUS</span><span class="vv g">● ACTIVE</span></div></div>
    <div class="mst"><div class="msth">RESPONSIBILITIES</div>
    <div class="tlb">Troubleshooting Linux and Windows servers</div>
    <div class="tlb">Tools: ServiceNow, Grafana for monitoring &amp; incident tracking</div>
    <div class="tlb">Administered Ansible server for config mgmt &amp; deployment automation</div>
    <div class="tlb">Supported knowledge transfer &amp; smooth infrastructure migration</div>
    <div class="tlb">Working on Dell models, vSAN &amp; iDRAC hardware</div>
    <div class="tlb">Streamlined IT ops using PowerShell CLI automation</div>
    <div class="tlb">Educated colleagues on virtualization concepts &amp; tools</div>
    <div class="tlb">Server lifecycle: maintenance mode, restoring hosts, minimal downtime</div>
    <div class="tlb">Incident management &amp; root-cause analysis (RCA)</div>
    <div class="tlb">Coordinated with vendors for hardware repair &amp; resolution</div></div>
    <div class="mst"><div class="msth">STACK</div>
    <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px">
      <span class="ptg" style="font-size:9px;padding:3px 8px">VMware vSphere</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">ESXi</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">vSAN (Dell)</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">iDRAC</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">Ansible</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">PowerShell</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">ServiceNow</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">Grafana</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">Windows Server</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">Linux</span>
    </div></div>`
  },
  job2: {
    t: 'ROLE-02 // INFOSYS LIMITED',
    h: `
    <div class="mst"><div class="msth">POSITION</div>
    <div class="kv"><span class="kk">TITLE</span><span class="vv b">VMware Admin / Systems Engineer</span></div>
    <div class="kv"><span class="kk">COMPANY</span><span class="vv">Infosys Limited</span></div>
    <div class="kv"><span class="kk">LOCATION</span><span class="vv">Bangalore, India</span></div>
    <div class="kv"><span class="kk">PERIOD</span><span class="vv a">NOV 2020 — AUG 2024</span></div></div>
    <div class="mst"><div class="msth">RESPONSIBILITIES</div>
    <div class="tlb">Performance issues: ESX/ESXi Host, Datastores, Cluster, vSAN, Windows/Linux VMs</div>
    <div class="tlb">Ticket tools: ServiceNow, Everest Snow, CISM (Incident, Task, Change)</div>
    <div class="tlb">Creating, deleting &amp; reverting snapshots; monitoring vCenter alarms; changing VM configs</div>
    <div class="tlb">Planning, testing, troubleshooting &amp; deployment of virtual machines</div>
    <div class="tlb">Performance reports (daily/weekly/monthly) &amp; RCA as required</div>
    <div class="tlb">HA, DRS, FT, DPM — knowledge &amp; hands-on implementation</div>
    <div class="tlb">Adding datastores to clusters; network &amp; server checks</div>
    <div class="tlb">Resolving ESXi host &amp; datastore/cluster alarms</div>
    <div class="tlb">HPE &amp; Cisco models; ILO &amp; KVM console; vROPs, VLNI management</div>
    <div class="tlb">Server launching/de-launching; disk consolidation on VMs</div>
    <div class="tlb">CPU/RAM resize, NIC/drive addition, P2V, vMotion &amp; sMotion operations</div></div>`
  },
  edu: {
    t: 'EDUCATION // BCA',
    h: `
    <div class="mst"><div class="msth">QUALIFICATION</div>
    <div class="kv"><span class="kk">DEGREE</span><span class="vv b">Bachelor of Computer Application (BCA)</span></div>
    <div class="kv"><span class="kk">INSTITUTION</span><span class="vv">JSS SMI UG &amp; PG Studies</span></div>
    <div class="kv"><span class="kk">LOCATION</span><span class="vv">Dharwad, India</span></div>
    <div class="kv"><span class="kk">PERIOD</span><span class="vv g">AUG 2017 — OCT 2020</span></div></div>
    <div class="mst"><div class="msth">PERSONAL DETAILS</div>
    <div class="kv"><span class="kk">ADDRESS</span><span class="vv">Bangalore, India</span></div>
    <div class="kv"><span class="kk">NATIONALITY</span><span class="vv">Indian</span></div>
    <div class="kv"><span class="kk">MARITAL STATUS</span><span class="vv">Unmarried</span></div>
    <div class="kv"><span class="kk">LANGUAGES</span><span class="vv a">English · Kannada · Hindi · Marathi</span></div></div>`
  },
  cert1: {
    t: 'AZURE ADMINISTRATOR ASSOCIATE',
    h: `
    <div class="mst"><div class="msth">CERTIFICATION DETAIL</div>
    <div class="kv"><span class="kk">CERT NAME</span><span class="vv b">Microsoft Azure Administrator Associate</span></div>
    <div class="kv"><span class="kk">ISSUER</span><span class="vv">Microsoft</span></div>
    <div class="kv"><span class="kk">CERT NO.</span><span class="vv a">UB2E33-6C8530</span></div>
    <div class="kv"><span class="kk">STATUS</span><span class="vv g">● ACTIVE</span></div>
    <div class="kv"><span class="kk">COVERS</span><span class="vv">Azure compute, storage, networking, identity &amp; governance</span></div></div>`
  },
  cert2: {
    t: 'VMWARE VSPHERE (INTERNAL)',
    h: `
    <div class="mst"><div class="msth">CERTIFICATION DETAIL</div>
    <div class="kv"><span class="kk">CERT NAME</span><span class="vv b">Internal Course on VMware vSphere</span></div>
    <div class="kv"><span class="kk">ISSUER</span><span class="vv">Internal / Infosys</span></div>
    <div class="kv"><span class="kk">STATUS</span><span class="vv g">● ACTIVE</span></div>
    <div class="kv"><span class="kk">COVERS</span><span class="vv">vSphere fundamentals, ESXi, vCenter, cluster mgmt</span></div></div>`
  },
  proj1: {
    t: 'PROJECT: ANSIBLE AUTOMATION',
    h: `
    <div class="mst"><div class="msth">OVERVIEW</div>
    <p style="font-size:10px;color:var(--mid);line-height:1.7">Administered and maintained Ansible server at Accenture for automation of configuration management and deployment tasks. Improved efficiency and significantly reduced manual errors across infrastructure operations.</p></div>
    <div class="mst"><div class="msth">IMPACT</div>
    <div class="kv"><span class="kk">MANUAL ERRORS</span><span class="vv g">REDUCED SIGNIFICANTLY</span></div>
    <div class="kv"><span class="kk">DEPLOYMENT</span><span class="vv g">AUTOMATED CONFIG MGMT</span></div>
    <div class="kv"><span class="kk">TEAM IMPACT</span><span class="vv b">EDUCATED COLLEAGUES ON CONCEPTS</span></div></div>
    <div class="mst"><div class="msth">TECH STACK</div>
    <div style="display:flex;flex-wrap:wrap;gap:5px">
      <span class="ptg" style="font-size:9px;padding:3px 8px">Ansible</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">PowerShell</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">Linux</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">Windows Server</span>
      <span class="ptg" style="font-size:9px;padding:3px 8px">VMware</span>
    </div></div>`
  },
  proj2: {
    t: 'PROJECT: INFRA MIGRATION',
    h: `
    <div class="mst"><div class="msth">OVERVIEW</div>
    <p style="font-size:10px;color:var(--mid);line-height:1.7">Contributed to a major infrastructure transition phase at Accenture — supporting full knowledge transfer, system handover, and ensuring smooth migration of infrastructure operations with zero disruption.</p></div>
    <div class="mst"><div class="msth">IMPACT</div>
    <div class="kv"><span class="kk">DOWNTIME</span><span class="vv g">ZERO UNPLANNED</span></div>
    <div class="kv"><span class="kk">KT STATUS</span><span class="vv g">COMPLETE</span></div>
    <div class="kv"><span class="kk">TOOLS</span><span class="vv b">SERVICENOW · GRAFANA</span></div></div>`
  },
  proj3: {
    t: 'PROJECT: vSAN PERF TUNING',
    h: `
    <div class="mst"><div class="msth">OVERVIEW</div>
    <p style="font-size:10px;color:var(--mid);line-height:1.7">At Infosys, worked on performance issues across ESX/ESXi Hosts, Datastores, Clusters, vSAN, and Virtual Machines running both Windows and Linux OS. Provided RCA and performance reports on daily/weekly/monthly cadence.</p></div>
    <div class="mst"><div class="msth">SCOPE</div>
    <div class="kv"><span class="kk">SYSTEMS</span><span class="vv b">ESXi · vSAN · Datastores · Clusters</span></div>
    <div class="kv"><span class="kk">REPORTING</span><span class="vv g">DAILY / WEEKLY / MONTHLY</span></div>
    <div class="kv"><span class="kk">RCA</span><span class="vv g">PROVIDED AS NEEDED</span></div>
    <div class="kv"><span class="kk">HARDWARE</span><span class="vv">HPE · Cisco · Dell models</span></div></div>`
  },
  proj4: {
    t: 'PROJECT: VM LIFECYCLE MGMT',
    h: `
    <div class="mst"><div class="msth">OVERVIEW</div>
    <p style="font-size:10px;color:var(--mid);line-height:1.7">Managed end-to-end virtual machine lifecycle at Infosys — from planning, P2V migration, production deployment, to ongoing operations including CPU/RAM resizing, NIC/drive additions, vMotion, sMotion, server launching and de-launching.</p></div>
    <div class="mst"><div class="msth">OPERATIONS</div>
    <div class="kv"><span class="kk">MIGRATION</span><span class="vv g">P2V · V2V · vMotion · sMotion</span></div>
    <div class="kv"><span class="kk">SIZING</span><span class="vv g">CPU/RAM RESIZE · NIC/DRIVE ADD</span></div>
    <div class="kv"><span class="kk">SNAPSHOTS</span><span class="vv b">CREATE · REVERT · DELETE</span></div>
    <div class="kv"><span class="kk">DR</span><span class="vv">HA · DRS · FT · DPM</span></div></div>`
  }
};

function openModal(k) {
  const m = MD[k];
  if (!m) return;
  document.getElementById('mt').textContent = m.t;
  document.getElementById('mbody').innerHTML = m.h;
  document.getElementById('mo').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function cmo() {
  document.getElementById('mo').classList.remove('open');
  document.body.style.overflow = '';
}
function cmoOvl(e) {
  if (e.target.id === 'mo') cmo();
}

/* ── TERMINAL ── */
const tout   = document.getElementById('tout');
const tinput = document.getElementById('tinput');
let th = [], thi = -1;

function tp(text, cls) {
  const d = document.createElement('div');
  d.className = 'ln ' + (cls || '');
  d.textContent = text;
  tout.appendChild(d);
  tout.scrollTop = tout.scrollHeight;
}

const cmds = {
  help: () => {
    tp('Available commands:', 'info');
    ['whoami','skills','certs','experience','contact','vminfo','uptime','clear'].forEach(c => tp('  ' + c, ''));
  },
  whoami: () => {
    tp('vajrakumar.navale @ infra-vm-01', 'ok');
    tp('Role    : VMware Engineer | Win & Linux Admin', '');
    tp('Company : Accenture (current) · Infosys (prev)', '');
    tp('Location: Bangalore, India', '');
    tp('Status  : Open to Work', 'ok');
  },
  skills: () => {
    tp('SKILL MATRIX:', 'info');
    [
      ['vSphere/ESXi',   '█████████████████████ 95%'],
      ['vCenter',        '████████████████████  93%'],
      ['vROPS',          '█████████████████     82%'],
      ['vSAN',           '█████████████████     82%'],
      ['Windows Admin',  '██████████████████    90%'],
      ['Linux Admin',    '█████████████████▌    88%'],
      ['PowerShell',     '█████████████████     82%'],
      ['Ansible',        '████████████████      76%']
    ].forEach(([k, v]) => tp('  ' + k.padEnd(14) + ' ' + v, ''));
  },
  certs: () => {
    tp('ACTIVE CERTIFICATIONS:', 'info');
    tp('  ✓ Azure Administrator Associate (CNo. UB2E33-6C8530)', 'ok');
    tp('  ✓ VMware vSphere Internal Course', 'ok');
    tp('  ⧗ ITIL Foundation (In Progress)', '');
  },
  experience: () => {
    tp('WORK HISTORY:', 'info');
    tp('  [CURRENT] Accenture, Bangalore — AUG 2024–Present', 'ok');
    tp('  [PREV]    Infosys Limited, Bangalore — NOV 2020–AUG 2024', '');
  },
  contact: () => {
    tp('CONTACT:', 'info');
    tp('  Email   : navalevajrakumar@gmail.com', '');
    tp('  Phone   : +91 9148285297', '');
    tp('  LinkedIn: linkedin.com/in/vajrakumar-navale', '');
    tp('  Location: Bangalore, India', '');
  },
  vminfo: () => {
    tp('vSphere Environment:', 'info');
    tp('  vCenter : PROD · vSphere 7/8 · ACTIVE', 'ok');
    tp('  vSAN    : Dell Models · HEALTHY', 'ok');
    tp('  iDRAC   : MONITORED · OK', 'ok');
    tp('  Ansible : Config Mgmt · RUNNING', 'ok');
    tp('  vROPS   : Monitoring · LIVE', 'ok');
  },
  uptime: () => {
    tp('Career Uptime: 5+ years in VMware Infra', 'ok');
    tp('Accenture    : Current — AUG 2024+', 'ok');
    tp('Infosys      : NOV 2020 – AUG 2024 (4 yrs)', '');
  },
  clear: () => { tout.innerHTML = ''; }
};

tinput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const cmd = tinput.value.trim().toLowerCase();
    if (!cmd) return;
    tp('$ ' + cmd, 'cmd');
    th.unshift(cmd);
    thi = -1;
    if (cmds[cmd]) cmds[cmd]();
    else tp("bash: " + cmd + ": not found (try 'help')", 'err');
    tinput.value = '';
  } else if (e.key === 'ArrowUp') {
    if (thi < th.length - 1) { thi++; tinput.value = th[thi] || ''; }
    e.preventDefault();
  } else if (e.key === 'ArrowDown') {
    if (thi > 0) { thi--; tinput.value = th[thi] || ''; }
    else { thi = -1; tinput.value = ''; }
    e.preventDefault();
  }
});

let termInit = false;
function tTerm() {
  const t = document.getElementById('term');
  if (t.classList.contains('open')) {
    t.classList.remove('open');
  } else {
    t.classList.add('open');
    if (!termInit) {
      tp('VMware Portfolio Terminal — Vajrakumar Navale', 'ok');
      tp("Type 'help' for commands", 'info');
      termInit = true;
    }
    tinput.focus();
  }
}
function cTerm() { document.getElementById('term').classList.remove('open'); }

/* ── INTERSECTION OBSERVER (skill bars animate on scroll) ── */
const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.querySelectorAll('.skf:not(.on)').forEach(f => {
        f.style.width = (parseFloat(f.dataset.p || 0) * 100) + '%';
        setTimeout(() => f.classList.add('on'), 100);
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.rc').forEach(c => obs.observe(c));

/* ── SWITCH PORT RANDOM ACTIVITY ── */
setInterval(() => {
  document.querySelectorAll('.swp.ac').forEach(p => {
    if (Math.random() > 0.7) {
      p.classList.remove('ac');
      setTimeout(() => {
        if (Math.random() > 0.3) p.classList.add('ac');
      }, 300 + Math.random() * 800);
    }
  });
}, 1200);

/* ── KEYBOARD SHORTCUTS ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') cmo();
  if (e.key === '`') tTerm();
});
