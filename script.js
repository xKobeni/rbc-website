
const icon = name=>'<svg class="icon" aria-hidden="true"><use href="#'+name+'"/></svg>';
const crest=document.querySelector('.brand img').src; const tabs=[['Home','home'],['Activity','activity'],['Budget','pie'],['Savings','target'],['More','grid']]; let current='Home',hidden=false;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function selectTab(next, focus = true) {
  if (next === current || !tabs.some(t => t[0] === next)) return;
  const direction = tabs.findIndex(t => t[0] === next) > tabs.findIndex(t => t[0] === current) ? 'enter-next' : 'enter-prev';
  current = next; draw();
  const panel = document.getElementById('phone-content');
  panel.classList.remove('enter-next','enter-prev');
  if (!reducedMotion.matches) { void panel.offsetWidth; panel.classList.add(direction); }
  if (focus) document.querySelector('[data-tab="'+current+'"]').focus({preventScroll:true});
}

const mini=(name)=>'<span class="mini-icon">'+icon(name)+'</span>';
const row=(name,desc,ico,amount,color='var(--dark)')=>'<div class="ph-row">'+mini(ico)+'<div><strong>'+name+'</strong><small>'+desc+'</small></div><b style="color:'+color+'">'+amount+'</b></div>';
const head=()=>'<div class="ph-head"><img alt="" width="30" height="30" src="'+crest+'"><div><small>Royal Budgeting Companion</small><strong>'+(current==='Home'?'Hello, student!':current)+'</strong></div>'+icon('settings')+'</div>';
const bar=p=>'<div class="ph-bar"><span style="width:'+p+'%"></span></div>';
function draw(){let body='';if(current==='Home'){body='<div class="wallet"><button class="eye" id="balance-toggle" aria-label="'+(hidden?'Show':'Hide')+' Home preview balance" aria-pressed="'+hidden+'">'+icon('eye')+'</button><small>Available balance</small><strong>'+(hidden?'₱ •••••':'₱1,000.00')+'</strong><small>'+(hidden?'Savings · •••':'₱500.00 set aside')+'</small><div class="wallet-total"><div><small>Income</small><b>'+(hidden?'•••':'₱5,000.00')+'</b></div><div><small>Expenses</small><b>'+(hidden?'•••':'₱3,500.00')+'</b></div></div></div><div class="ph-actions">'+[['Income','income'],['Expense','expense'],['Save','target'],['Insights','chart']].map(x=>'<div class="ph-action"><span>'+icon(x[1])+'</span>'+x[0]+'</div>').join('')+'</div><div class="ph-title">Recent activity <small>This month</small></div>'+row('Food & drinks','Expense','utensils',hidden?'•••':'−₱150.00','var(--red)')+row('Allowance','Income','wallet',hidden?'•••':'+₱5,000.00','var(--green)');}else if(current==='Activity'){body='<div class="ph-title">Transactions</div><div class="ph-filter"><span>All</span><span>Income</span><span>Expense</span></div><div class="ph-box"><strong>December · sample</strong><p>Review your records by date or category.</p></div>'+row('Food & drinks','Daily spending','utensils','−₱150','var(--red)')+row('Transportation','Daily spending','bus','−₱40','var(--red)')+row('Allowance','Income','wallet','+₱5,000','var(--green)')+row('School needs','Expense','book','−₱350','var(--red)');}else if(current==='Budget'){body='<div class="wallet"><small>Monthly spending</small><strong>₱3,500</strong><small>of ₱4,000 budget</small></div><div class="ph-box"><strong>Overall budget</strong>'+bar(87.5)+'<p>₱500 remaining · 87.5% used</p></div><div class="ph-box"><strong>Food & drinks</strong>'+bar(70)+'<p>₱1,400 of ₱2,000</p></div><div class="ph-box"><strong>Transportation</strong>'+bar(55)+'<p>₱550 of ₱1,000</p></div>';}else if(current==='Savings'){body='<div class="wallet"><small>Total allocated savings</small><strong>₱500.00</strong><small>One sample goal</small></div><div class="ph-filter"><span>Active</span><span>Achieved</span><span>Hidden</span></div><div class="ph-box">'+row('School supplies','Savings goal','book','25%')+'<p>₱500 of ₱2,000</p>'+bar(25)+'<p>Save at your own pace.</p></div>';}else{body='<div class="ph-title">Financial awareness</div>'+row('Financial Insights','Review spending patterns','chart','')+row('Manage categories','Personalize your budget','grid','')+row('App tutorial','Learn how to navigate RBC','book','')+row('Privacy & settings','Make RBC your own','settings','');}const panel = document.getElementById('phone-content');
  panel.innerHTML = head() + body;
  panel.setAttribute('aria-labelledby', 'preview-tab-' + current);
  document.querySelector('.phone-tabs').innerHTML = tabs.map(([label, symbol]) => {
    const selected = current === label;
    return '<button type="button" role="tab" id="preview-tab-' + label +
      '" aria-controls="phone-content" aria-selected="' + selected + '" tabindex="' +
      (selected ? 0 : -1) + '" data-tab="' + label + '"><span>' + icon(symbol) + '</span>' + label + '</button>';
  }).join('');document.querySelectorAll('.phone-tabs button').forEach(b=>b.addEventListener('click',()=>{selectTab(b.dataset.tab)}));document.getElementById('balance-toggle')?.addEventListener('click',()=>{hidden=!hidden;draw();document.getElementById('balance-toggle').focus({preventScroll:true})});}draw();
const fields=['income-input','expense-input','saving-input'].map(id=>document.getElementById(id));const fmt=new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP'});function cents(v){const s=v.trim();if(!/^\d{1,9}(?:\.\d{0,2})?$/.test(s))return null;const [w,d='']=s.split('.');return Number(w)*100+Number(d.padEnd(2,'0'));}function calculate(){const a=fields.map(x=>cents(x.value));const out=document.getElementById('calc-result'),text=document.getElementById('calc-explanation');if(a.includes(null)){out.textContent='—';text.textContent='Enter nonnegative amounts with up to two decimal places.';return;}const net=a[0]-a[1]-a[2];out.textContent=fmt.format(net/100);text.textContent=net<0?'Planned spending and savings exceed income.':'Income − expenses − savings';}fields.forEach(f=>f.addEventListener('input',()=>{calculate();const result=document.querySelector('.result');result.classList.remove('changed');if(!reducedMotion.matches){void result.offsetWidth;result.classList.add('changed')}}));document.getElementById('reset-calc').addEventListener('click',()=>{['5000','3500','500'].forEach((v,i)=>fields[i].value=v);calculate()});
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('navigation');

function setNavOpen(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

toggle.addEventListener('click', () => setNavOpen(!nav.classList.contains('open')));
nav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !nav.classList.contains('open')) return;
  setNavOpen(false);
  const target = document.getElementById(link.hash.slice(1));
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setNavOpen(false);
    toggle.focus();
  }
});
matchMedia('(max-width: 700px)').addEventListener('change', () => setNavOpen(false));
toggle.closest('.nav').classList.add('nav-ready');

if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('waiting');obs.observe(el)}})}

// Stagger related content, without delaying the page itself.
document.querySelectorAll('.reveal').forEach(group => {
  Array.from(group.children).forEach((child,i) => child.style.setProperty('--stagger',`${Math.min(i,5)*55}ms`));
});
const progress = document.querySelector('.reading-progress');
let scrollScheduled = false;
function paintProgress() {
  const length = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${length > 0 ? Math.max(0,Math.min(1,scrollY/length)) : 0})`;
  scrollScheduled = false;
}
function scheduleProgress(){ if (!scrollScheduled) {scrollScheduled=true;requestAnimationFrame(paintProgress);} }
addEventListener('scroll',scheduleProgress,{passive:true});
addEventListener('resize',scheduleProgress);paintProgress();
// Keyboard navigation for the preview tabs.
document.querySelector('.phone-tabs').addEventListener('keydown', event => {
  const index=tabs.findIndex(t=>t[0]===current);
  let next=index;
  if(event.key==='ArrowRight')next=(index + 1) % tabs.length;
  else if(event.key==='ArrowLeft')next=(index - 1 + tabs.length) % tabs.length;
  else if(event.key==='Home')next=0;
  else if(event.key==='End')next=tabs.length-1;
  else return;
  event.preventDefault();selectTab(tabs[next][0]);
});
// Download links point at a public Vercel Blob URL. Check availability with HEAD
// requests only, never the APK body. A local file:// preview cannot check, so skip it.
const apkLinks = Array.from(document.querySelectorAll('[data-apk]'));
const downloadStatus = document.getElementById('download-status');
function disableApkLink(link) {
  link.setAttribute('aria-disabled', 'true');
  link.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById('download').scrollIntoView({behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  });
}
if (/^https?:$/.test(location.protocol) && apkLinks.length) {
  const urls = [...new Set(apkLinks.map(link => link.href))];
  const checks = urls.map(async (url) => {
    try {
      const response = await fetch(url, { method: 'HEAD', cache: 'no-cache' });
      const type = response.headers.get('content-type') || '';
      const missing = response.status === 404 || response.status === 410 ||
        (response.ok && type.includes('text/html'));
      if (missing) apkLinks.filter(link => link.href === url).forEach(disableApkLink);
      return { missing, bytes: response.ok ? Number(response.headers.get('content-length')) || 0 : 0 };
    } catch {
      // Keep the link usable when the browser cannot perform a cross-origin check.
      return { missing: false, bytes: 0 };
    }
  });
  Promise.all(checks).then(results => {
    const live = results.filter(result => !result.missing);
    if (!live.length) {
      downloadStatus.textContent = 'The Android APK is currently unavailable. You can still launch the web app.';
      return;
    }
    const bytes = Math.max(...live.map(result => result.bytes));
    downloadStatus.textContent = (bytes > 0 ? `${(bytes / 1024 / 1024).toFixed(1)} MB · ` : '') +
      'Android may ask for permission to install the APK. Keep Play Protect enabled.';
  });
}
