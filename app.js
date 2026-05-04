// ═══════════════════════════════════════════════════
// DATABASE SIMULATION (localStorage = MySQL equivalent)
// ═══════════════════════════════════════════════════
const DB_KEY = 'tobipharm_db';

const SEED_MEDICINES = [
  {id:1, name:'Amoxicillin 500mg',       category:'Antibiotics',   supplier:'PharmaCo Ltd', batch:'BT-2241',mfg:'2023-06-01',expiry:'2025-06-15',stock:45, maxStock:200,unit:'capsules',storage:'Room temperature',reorder:40, price:1.20},
  {id:2, name:'Paracetamol 500mg',        category:'Analgesics',    supplier:'MedSupply GH', batch:'BT-1892',mfg:'2024-03-01',expiry:'2027-03-01',stock:320,maxStock:500,unit:'tablets', storage:'Room temperature',reorder:100,price:0.05},
  {id:3, name:'Metformin 850mg',          category:'Antidiabetics', supplier:'DiabCare Ltd', batch:'BT-3310',mfg:'2023-01-20',expiry:'2026-01-20',stock:180,maxStock:300,unit:'tablets', storage:'Cool & dry',      reorder:60, price:0.35},
  {id:4, name:'Artemether/Lumefantrine',  category:'Antimalarials', supplier:'AfriMed GH',   batch:'BT-0099',mfg:'2023-04-01',expiry:'2025-04-10',stock:12, maxStock:150,unit:'tablets', storage:'Room temperature',reorder:30, price:3.50},
  {id:5, name:'Ibuprofen 400mg',          category:'Analgesics',    supplier:'MedSupply GH', batch:'BT-2009',mfg:'2024-11-01',expiry:'2026-11-30',stock:210,maxStock:400,unit:'tablets', storage:'Room temperature',reorder:80, price:0.10},
  {id:6, name:'Ciprofloxacin 250mg',      category:'Antibiotics',   supplier:'PharmaCo Ltd', batch:'BT-1770',mfg:'2022-12-01',expiry:'2024-12-01',stock:30, maxStock:200,unit:'tablets', storage:'Room temperature',reorder:40, price:0.80},
  {id:7, name:'ORS Sachets',              category:'Rehydration',   supplier:'AfriMed GH',   batch:'BT-4412',mfg:'2024-02-14',expiry:'2026-08-14',stock:95, maxStock:300,unit:'sachets', storage:'Cool & dry',      reorder:50, price:0.30},
  {id:8, name:'Folic Acid 5mg',           category:'Vitamins',      supplier:'NutriPharma',  batch:'BT-3300',mfg:'2023-05-01',expiry:'2025-05-01',stock:60, maxStock:250,unit:'tablets', storage:'Room temperature',reorder:50, price:0.04},
  {id:9, name:'Omeprazole 20mg',          category:'Antacids',      supplier:'DiabCare Ltd', batch:'BT-5512',mfg:'2024-07-20',expiry:'2027-07-20',stock:8,  maxStock:150,unit:'capsules',storage:'Cool & dry',      reorder:20, price:0.50},
  {id:10,name:'Chloroquine 250mg',        category:'Antimalarials', supplier:'AfriMed GH',   batch:'BT-2801',mfg:'2024-03-15',expiry:'2026-03-15',stock:140,maxStock:200,unit:'tablets', storage:'Room temperature',reorder:40, price:0.25},
  {id:11,name:'Vitamin C 1000mg',         category:'Vitamins',      supplier:'NutriPharma',  batch:'BT-7001',mfg:'2025-01-10',expiry:'2028-01-10',stock:500,maxStock:600,unit:'tablets', storage:'Room temperature',reorder:100,price:0.15},
  {id:12,name:'Doxycycline 100mg',        category:'Antibiotics',   supplier:'PharmaCo Ltd', batch:'BT-1663',mfg:'2023-04-28',expiry:'2025-04-28',stock:22, maxStock:180,unit:'capsules',storage:'Protect from light',reorder:30,price:0.65},
  {id:13,name:'Salbutamol Inhaler',       category:'Respiratory',   supplier:'RespiraCo',    batch:'BT-9020',mfg:'2024-06-01',expiry:'2027-06-01',stock:35, maxStock:80, unit:'bottles', storage:'Room temperature',reorder:10, price:12.00},
  {id:14,name:'Diazepam 5mg',             category:'CNS',           supplier:'NeuroPharma',  batch:'BT-6611',mfg:'2024-08-01',expiry:'2027-08-01',stock:18, maxStock:100,unit:'tablets', storage:'Cool & dry',      reorder:15, price:0.90},
  {id:15,name:'Hydrocortisone Cream 1%',  category:'Dermatology',   supplier:'SkinCare Ltd', batch:'BT-3392',mfg:'2023-09-01',expiry:'2025-09-01',stock:42, maxStock:120,unit:'tubes',   storage:'Cool & dry',      reorder:20, price:4.50},
];

const SEED_USERS = [
  {id:1,name:'Bennard Jones',    staffId:'TP-001',role:'admin',      password:'admin123', email:'kofi@tobipharm.gh',   status:'active', avatar:'KA',color:'linear-gradient(135deg,#b57dff,#4da6ff)',lastLogin:new Date().toISOString()},
  {id:2,name:'Ama Garr',    staffId:'TP-002',role:'pharmacist', password:'pharma123',email:'ama@tobipharm.gh',    status:'active', avatar:'AB',color:'linear-gradient(135deg,#4da6ff,#00c98d)',lastLogin:new Date(Date.now()-86400000).toISOString()},
  {id:3,name:'Kwame Dugah',   staffId:'TP-003',role:'cashier',    password:'cash123',  email:'kwame@tobipharm.gh',  status:'active', avatar:'KM',color:'linear-gradient(135deg,#e5a11a,#f0883e)',lastLogin:new Date(Date.now()-2*86400000).toISOString()},
  {id:4,name:'Efua Fish',     staffId:'TP-004',role:'pharmacist', password:'pharma456',email:'efua@tobipharm.gh',   status:'inactive',avatar:'ED',color:'linear-gradient(135deg,#00c98d,#4da6ff)',lastLogin:null},
];

function seedSales(now){
  const day=86400000;
  return[
    {id:'RCP-0001',date:new Date(now-6*day).toISOString(),customer:'Ama Boateng',   servedBy:'TP-002',payment:'Cash',     items:[{medId:2,name:'Paracetamol 500mg',qty:20,price:0.05},{medId:7,name:'ORS Sachets',qty:5,price:0.30}],subtotal:2.50,discount:0,total:2.50},
    {id:'RCP-0002',date:new Date(now-5*day).toISOString(),customer:'Kwame Mensah',  servedBy:'TP-003',payment:'MoMo',     items:[{medId:13,name:'Salbutamol Inhaler',qty:1,price:12.00}],subtotal:12.00,discount:0,total:12.00},
    {id:'RCP-0003',date:new Date(now-5*day).toISOString(),customer:'',              servedBy:'TP-003',payment:'Cash',     items:[{medId:5,name:'Ibuprofen 400mg',qty:10,price:0.10},{medId:8,name:'Folic Acid 5mg',qty:30,price:0.04}],subtotal:2.20,discount:0,total:2.20},
    {id:'RCP-0004',date:new Date(now-4*day).toISOString(),customer:'Efua Asante',   servedBy:'TP-002',payment:'Card',     items:[{medId:3,name:'Metformin 850mg',qty:60,price:0.35},{medId:9,name:'Omeprazole 20mg',qty:14,price:0.50}],subtotal:28.00,discount:5,total:26.60},
    {id:'RCP-0005',date:new Date(now-3*day).toISOString(),customer:'Yaw Darko',     servedBy:'TP-003',payment:'MoMo',     items:[{medId:4,name:'Artemether/Lumefantrine',qty:2,price:3.50}],subtotal:7.00,discount:0,total:7.00},
    {id:'RCP-0006',date:new Date(now-2*day).toISOString(),customer:'',              servedBy:'TP-002',payment:'Cash',     items:[{medId:2,name:'Paracetamol 500mg',qty:50,price:0.05},{medId:5,name:'Ibuprofen 400mg',qty:10,price:0.10}],subtotal:3.50,discount:0,total:3.50},
    {id:'RCP-0007',date:new Date(now-1*day).toISOString(),customer:'Adjoa Koomson', servedBy:'TP-002',payment:'Insurance',items:[{medId:14,name:'Diazepam 5mg',qty:28,price:0.90},{medId:3,name:'Metformin 850mg',qty:30,price:0.35}],subtotal:35.70,discount:10,total:32.13},
    {id:'RCP-0008',date:new Date(now-7200000).toISOString(),customer:'Kojo Frimpong',servedBy:'TP-003',payment:'Cash',   items:[{medId:7,name:'ORS Sachets',qty:10,price:0.30},{medId:11,name:'Vitamin C 1000mg',qty:20,price:0.15}],subtotal:6.00,discount:0,total:6.00},
  ];
}

// ── Load / Save DB ──
function loadData(){
  try{
    const raw=localStorage.getItem(DB_KEY);
    if(raw){const d=JSON.parse(raw);medicines=d.medicines||SEED_MEDICINES;users=d.users||SEED_USERS;sales=d.sales||seedSales(Date.now());auditLog=d.auditLog||[];nextMedId=d.nextMedId||16;nextSaleId=d.nextSaleId||9;nextUserId=d.nextUserId||5;}
    else{resetToSeed();}
  }catch(e){resetToSeed();}
}
function saveData(){
  localStorage.setItem(DB_KEY,JSON.stringify({medicines,users,sales,auditLog,nextMedId,nextSaleId,nextUserId}));
}
function resetToSeed(){medicines=[...SEED_MEDICINES.map(m=>({...m}))];users=[...SEED_USERS.map(u=>({...u}))];sales=seedSales(Date.now());auditLog=[];nextMedId=16;nextSaleId=9;nextUserId=5;saveData();}

// ── Working data arrays ──
let medicines=[], users=[], sales=[], auditLog=[];
let nextMedId=16,nextSaleId=9,nextUserId=5;
let currentUser=null, cart=[];

// ═══════════════════════════════════════════════════
// AUTH (Laravel-style: session / middleware)
// ═══════════════════════════════════════════════════
function doLogin(){
  const id=document.getElementById('li-id').value.trim();
  const pw=document.getElementById('li-pw').value;
  const err=document.getElementById('login-error');
  const user=users.find(u=>u.staffId===id&&u.password===pw);
  if(!user){err.textContent='Invalid Staff ID or password. Please try again.';err.style.display='block';return;}
  if(user.status==='inactive'){err.textContent='This account has been deactivated. Contact admin.';err.style.display='block';return;}
  currentUser=user;
  user.lastLogin=new Date().toISOString();
  saveData();
  logAudit('LOGIN',`${user.name} logged in`);
  document.getElementById('login-screen').style.display='none';
  document.getElementById('main-area').style.display='block';
  applyRoleUI();
  showPage('home');
  showToast(`Welcome back, ${user.name.split(' ')[0]}!`,'success');
}

function doLogout(){
  logAudit('LOGOUT',`${currentUser.name} logged out`);
  saveData();
  currentUser=null;cart=[];
  document.getElementById('main-area').style.display='none';
  document.getElementById('login-screen').style.display='flex';
  document.getElementById('li-id').value='';
  document.getElementById('li-pw').value='';
  document.getElementById('login-error').style.display='none';
}

// Role-based UI (Laravel middleware equivalent)
function applyRoleUI(){
  const u=currentUser;
  // Sidebar user info
  document.getElementById('sb-avatar').textContent=u.avatar;
  document.getElementById('sb-avatar').style.background=u.color;
  document.getElementById('sb-name').textContent=u.name;
  const rb=document.getElementById('sb-role-badge');
  rb.textContent=u.role;rb.className='user-role-badge role-'+u.role;
  // Show/hide admin nav items
  document.querySelectorAll('.admin-only').forEach(el=>el.style.display=u.role==='admin'?'flex':'none');
  document.getElementById('nav-admin-section').style.display=u.role==='admin'?'block':'none';
  // Topbar date
  document.getElementById('topbar-date').textContent=new Date().toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
}

// Middleware: guard admin pages
function requireAdmin(){
  if(!currentUser||currentUser.role!=='admin'){
    return false;
  }
  return true;
}
function requirePharmacistOrAdmin(){
  if(!currentUser||currentUser.role==='cashier'){return false;}
  return true;
}

// ═══════════════════════════════════════════════════
// AUDIT LOG (Laravel activity log equivalent)
// ═══════════════════════════════════════════════════
function logAudit(action,details){
  auditLog.unshift({id:Date.now(),action,details,user:currentUser?currentUser.name:'System',staffId:currentUser?currentUser.staffId:'–',time:new Date().toISOString()});
  if(auditLog.length>200)auditLog=auditLog.slice(0,200);
}

// ═══════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════
function showPage(page){
  // Role guards (like Laravel middleware)
  if((page==='admin'||page==='users'||page==='audit')&&!requireAdmin()){
    showToast('Access restricted to administrators','error');return;
  }
  if(page==='inventory'&&!requirePharmacistOrAdmin()){
    showToast('Cashiers cannot edit inventory','error');showPage('sales');return;
  }
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const pg=document.getElementById('page-'+page);if(pg)pg.classList.add('active');
  const nv=document.getElementById('nav-'+page);if(nv)nv.classList.add('active');
  const titles={home:'Welcome to TOBIPHARM',inventory:'Inventory Management',sales:'Sales / POS',history:'Sales History',admin:'Admin Panel',users:'User Management',audit:'Audit Log'};
  document.getElementById('page-title').textContent=titles[page]||'TOBIPHARM';
  document.getElementById('page-crumb').textContent='TOBIPHARM / '+(titles[page]||page);
  const tb=document.getElementById('topbar-btn');
  if(page==='inventory'&&requirePharmacistOrAdmin()){tb.style.display='';document.getElementById('topbar-btn-label').textContent='Add medicine';tb.onclick=openAddModal;}
  else if(page==='users'&&requireAdmin()){tb.style.display='';document.getElementById('topbar-btn-label').textContent='Add user';tb.onclick=openAddUserModal;}
  else tb.style.display='none';
  if(page==='inventory'){updateInvCatFilter();renderInv();}
  else if(page==='sales'){updateSalesStats();renderPOS();updatePOSCatFilter();}
  else if(page==='history'){updateSalesStats();renderHistory();}
  else if(page==='admin'){renderAdminPanel();}
  else if(page==='users'){renderUsers();}
  else if(page==='audit'){renderAudit();}
  else if(page==='home'){updateHeroStats();buildHeroBars();}
}

// ═══════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════
const TODAY=new Date();TODAY.setHours(0,0,0,0);
function daysTo(d){const x=new Date(d);x.setHours(0,0,0,0);return Math.floor((x-TODAY)/86400000);}
function expiryStatus(e){const d=daysTo(e);if(d<0)return'expired';if(d<=30)return'critical';if(d<=90)return'warning';return'good';}
function stockPct(s,m){return Math.round(s/m*100);}
function stockStatus(s,m){const p=s/m;if(p<=0.1)return'low';if(p<=0.3)return'adequate';return'ok';}
function fmtDate(s){if(!s)return'—';return new Date(s).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});}
function fmtDT(s){return new Date(s).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});}
function progressColor(s,m){const p=s/m;if(p<=0.1)return'#f85149';if(p<=0.3)return'#e5a11a';return'#00c98d';}
function fofLabel(e){const d=daysTo(e);if(d<0)return`<span style="color:var(--red);font-family:var(--mono);font-size:11px">–${Math.abs(d)}d</span>`;if(d===0)return`<span style="color:var(--red);font-family:var(--mono);font-size:11px">Today</span>`;if(d<=30)return`<span style="color:var(--amber);font-family:var(--mono);font-size:11px">${d}d</span>`;if(d<=90)return`<span style="color:#f0883e;font-family:var(--mono);font-size:11px">${d}d</span>`;return`<span style="color:var(--text3);font-family:var(--mono);font-size:11px">${d}d</span>`;}
function ghsFmt(n){return'GHS '+n.toLocaleString('en-GH',{minimumFractionDigits:2,maximumFractionDigits:2});}
function dlCSV(rows,fn){const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');const b=new Blob([csv],{type:'text/csv'});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=fn;a.click();URL.revokeObjectURL(u);}

// ─── Toast ───
let toastTimer=null;
function showToast(msg,type='success'){
  const t=document.getElementById('toast'),m=document.getElementById('toast-msg');
  t.className='toast show '+type;m.textContent=msg;
  if(toastTimer)clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),3000);
}

// ═══════════════════════════════════════════════════
// HOME
// ═══════════════════════════════════════════════════
function updateHeroStats(){
  document.getElementById('hero-total').textContent=medicines.length;
  document.getElementById('hero-expired').textContent=medicines.filter(m=>expiryStatus(m.expiry)==='expired').length;
  document.getElementById('hero-soon').textContent=medicines.filter(m=>['critical','warning'].includes(expiryStatus(m.expiry))).length;
  const todayRev=sales.filter(s=>new Date(s.date).toDateString()===TODAY.toDateString()).reduce((a,x)=>a+x.total,0);
  document.getElementById('hero-rev').textContent=todayRev>0?ghsFmt(todayRev):'GHS 0';
}
function buildHeroBars(){
  const days=['M','T','W','T','F','S','S'];
  const vals=days.map((_,i)=>{const d=new Date(TODAY);d.setDate(d.getDate()-(6-i));const ds=d.toDateString();return sales.filter(s=>new Date(s.date).toDateString()===ds).reduce((a,x)=>a+x.total,0);});
  const max=Math.max(...vals,1);
  document.getElementById('hero-bars').innerHTML=vals.map(v=>`<div style="flex:1;background:${v>0?'var(--accent-dim)':'var(--bg3)'};border-radius:3px 3px 0 0;height:${Math.max(3,Math.round(v/max*40))}px;border:1px solid rgba(0,201,141,0.15);cursor:default" title="GHS ${v.toFixed(2)}"></div>`).join('');
  document.getElementById('hero-bar-labels').innerHTML=days.map(d=>`<div style="flex:1;text-align:center;font-size:9px;color:var(--text3);font-family:var(--mono)">${d}</div>`).join('');
}

// ═══════════════════════════════════════════════════
// INVENTORY (Laravel InventoryController)
// ═══════════════════════════════════════════════════
let invTab='all',invSortKey='name',invSortDir=1,editInvId=null;

function updateInvStats(){
  const exp=medicines.filter(m=>expiryStatus(m.expiry)==='expired').length;
  const crit=medicines.filter(m=>expiryStatus(m.expiry)==='critical').length;
  const warn=medicines.filter(m=>expiryStatus(m.expiry)==='warning').length;
  const low=medicines.filter(m=>stockStatus(m.stock,m.maxStock)==='low').length;
  const good=medicines.filter(m=>expiryStatus(m.expiry)==='good'&&stockStatus(m.stock,m.maxStock)!=='low').length;
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
  set('st-total',medicines.length);set('st-expired',exp);set('st-critical',crit);set('st-low',low);set('st-good',good);
  set('itc-all',medicines.length);set('itc-expired',exp);set('itc-critical',crit);set('itc-warning',warn);set('itc-low',low);set('itc-good',good);
  const nb=document.getElementById('nav-alert-count');const alerts=exp+crit;nb.textContent=alerts;nb.style.display=alerts>0?'':'none';
  const ab=document.getElementById('alert-banner');
  if(exp>0){ab.style.display='flex';document.getElementById('alert-text').innerHTML=`<strong>${exp} expired item${exp>1?'s':''}</strong> found in inventory. Remove immediately.${crit>0?` Also ${crit} item${crit>1?'s':''} expiring within 30 days.`:''}`;}
  else if(crit>0){ab.style.display='flex';document.getElementById('alert-text').innerHTML=`<strong>${crit} item${crit>1?'s':''}</strong> expiring within 30 days. Review and reorder.`;}
  else ab.style.display='none';
}
function updateInvCatFilter(){
  const cats=[...new Set(medicines.map(m=>m.category))].sort();
  ['inv-cat','pos-cat'].forEach(selId=>{const s=document.getElementById(selId);if(!s)return;const c=s.value;s.innerHTML='<option value="">All categories</option>'+cats.map(x=>`<option value="${x}"${x===c?' selected':''}>${x}</option>`).join('');});
}
function setInvTab(tab,el){invTab=tab;document.querySelectorAll('#page-inventory .ftab').forEach(t=>t.classList.remove('active'));el.classList.add('active');renderInv();}
function sortInv(key){if(invSortKey===key)invSortDir*=-1;else{invSortKey=key;invSortDir=1;}document.querySelectorAll('[id^="ish-"]').forEach(e=>{e.textContent='↕';e.parentElement.classList.remove('sorted');});const ic=document.getElementById('ish-'+key);if(ic){ic.textContent=invSortDir===1?'↑':'↓';ic.parentElement.classList.add('sorted');}renderInv();}
function renderInv(){
  const search=document.getElementById('inv-search').value.toLowerCase();
  const catF=document.getElementById('inv-cat').value;
  let data=medicines.filter(m=>{
    const ms=!search||[m.name,m.category,m.supplier||'',m.batch||''].some(f=>f.toLowerCase().includes(search));
    const mc=!catF||m.category===catF;
    const es=expiryStatus(m.expiry);const ss=stockStatus(m.stock,m.maxStock);
    let mt=true;
    if(invTab==='expired')mt=es==='expired';else if(invTab==='critical')mt=es==='critical';else if(invTab==='warning')mt=es==='warning';else if(invTab==='low')mt=ss==='low';else if(invTab==='good')mt=es==='good'&&ss!=='low';
    return ms&&mc&&mt;
  });
  data.sort((a,b)=>{let av,bv;if(invSortKey==='expiry'){av=new Date(a.expiry);bv=new Date(b.expiry);}else if(invSortKey==='stock'){av=a.stock/a.maxStock;bv=b.stock/b.maxStock;}else if(invSortKey==='category'){av=a.category;bv=b.category;}else{av=a.name.toLowerCase();bv=b.name.toLowerCase();}return av<bv?-invSortDir:av>bv?invSortDir:0;});
  const tbody=document.getElementById('inv-tbody');
  if(!data.length){tbody.innerHTML=`<tr><td colspan="8"><div class="empty"><p>No medicines match your filters.</p></div></td></tr>`;updateInvStats();return;}
  const eb={expired:`<span class="badge bdg-expired">Expired</span>`,critical:`<span class="badge bdg-critical">Critical</span>`,warning:`<span class="badge bdg-warning">Warning</span>`,good:`<span class="badge bdg-good">Good</span>`};
  // Check if current user can edit (pharmacist or admin only)
  const canEdit=requirePharmacistOrAdmin();
  tbody.innerHTML=data.map(m=>{
    const es=expiryStatus(m.expiry);const ss=stockStatus(m.stock,m.maxStock);
    const pct=stockPct(m.stock,m.maxStock);const pc=progressColor(m.stock,m.maxStock);
    const rc=es==='expired'?'row-expired':es==='critical'?'row-critical':'';
    const stkBadge=ss==='low'?`<span class="badge bdg-low" style="margin-left:4px">Low</span>`:ss==='adequate'?`<span class="badge" style="background:var(--blue-dim);color:var(--blue);border:1px solid rgba(77,166,255,.2);margin-left:4px">Adq</span>`:'';
    return `<tr class="${rc}">
      <td><div class="med-name">${m.name}</div><div class="med-meta">${m.batch||''}${m.supplier?' · '+m.supplier:''}</div></td>
      <td class="hide-sm"><span class="badge bdg-cat">${m.category}</span></td>
      <td><div style="${es==='expired'?'color:var(--red);font-weight:500':es==='critical'?'color:var(--amber);font-weight:500':'color:var(--text2)'}">${fmtDate(m.expiry)}</div>${m.mfg?`<div style="font-size:11px;color:var(--text3)">Mfg: ${fmtDate(m.mfg)}</div>`:''}</td>
      <td>${m.stock.toLocaleString()} / ${m.maxStock.toLocaleString()} ${m.unit}${stkBadge}${m.reorder&&m.stock<=m.reorder?`<span class="badge bdg-low" style="margin-left:4px;font-size:10px">Reorder</span>`:''}</td>
      <td class="hide-sm"><div style="display:flex;align-items:center;gap:8px"><div class="progress"><div class="progress-fill" style="width:${pct}%;background:${pc}"></div></div><span style="font-size:11px;font-family:var(--mono);color:var(--text3)">${pct}%</span></div></td>
      <td>${eb[es]}</td><td>${fofLabel(m.expiry)}</td>
      <td style="text-align:right"><div class="actions" style="justify-content:flex-end">
        ${canEdit?`<button class="icon-btn" onclick="openEditInv(${m.id})" title="Edit"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="icon-btn danger" onclick="delMed(${m.id})" title="Delete"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>`:'<span style="font-size:11px;color:var(--text3)">View only</span>'}
      </div></td>
    </tr>`;
  }).join('');
  updateInvStats();
}
function delMed(id){
  if(!requirePharmacistOrAdmin()){showToast('Permission denied','error');return;}
  if(!confirm('Remove this medicine from inventory?'))return;
  const m=medicines.find(x=>x.id===id);
  logAudit('DELETE_MED',`Deleted: ${m?m.name:'unknown'}`);
  medicines=medicines.filter(m=>m.id!==id);
  saveData();updateInvCatFilter();renderInv();
  showToast('Medicine removed','info');
}
function openAddModal(){
  if(!requirePharmacistOrAdmin()){showToast('Permission denied','error');return;}
  editInvId=null;
  document.getElementById('inv-modal-title').textContent='Add medicine';
  ['f-name','f-cat','f-supplier','f-batch','f-expiry','f-mfg','f-stock','f-maxstock','f-reorder','f-price'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  document.getElementById('f-unit').value='tablets';document.getElementById('f-storage').value='Room temperature';
  document.getElementById('inv-modal').classList.add('open');
}
function openEditInv(id){
  if(!requirePharmacistOrAdmin()){showToast('Permission denied','error');return;}
  const m=medicines.find(x=>x.id===id);if(!m)return;
  editInvId=id;document.getElementById('inv-modal-title').textContent='Edit medicine';
  document.getElementById('f-name').value=m.name;document.getElementById('f-cat').value=m.category;
  document.getElementById('f-supplier').value=m.supplier||'';document.getElementById('f-batch').value=m.batch||'';
  document.getElementById('f-expiry').value=m.expiry;document.getElementById('f-mfg').value=m.mfg||'';
  document.getElementById('f-stock').value=m.stock;document.getElementById('f-maxstock').value=m.maxStock;
  document.getElementById('f-unit').value=m.unit;document.getElementById('f-storage').value=m.storage||'Room temperature';
  document.getElementById('f-reorder').value=m.reorder||'';document.getElementById('f-price').value=m.price||'';
  document.getElementById('inv-modal').classList.add('open');
}
function closeInvModal(){document.getElementById('inv-modal').classList.remove('open');}
function saveInvModal(){
  const name=document.getElementById('f-name').value.trim(),cat=document.getElementById('f-cat').value.trim(),expiry=document.getElementById('f-expiry').value;
  const stock=parseInt(document.getElementById('f-stock').value),maxStock=parseInt(document.getElementById('f-maxstock').value);
  if(!name||!cat||!expiry||isNaN(stock)||isNaN(maxStock)){showToast('Please fill in all required fields','error');return;}
  const entry={id:editInvId||nextMedId++,name,category:cat,supplier:document.getElementById('f-supplier').value.trim(),batch:document.getElementById('f-batch').value.trim(),mfg:document.getElementById('f-mfg').value||'',expiry,stock,maxStock,unit:document.getElementById('f-unit').value,storage:document.getElementById('f-storage').value,reorder:parseInt(document.getElementById('f-reorder').value)||0,price:parseFloat(document.getElementById('f-price').value)||0};
  if(editInvId){const idx=medicines.findIndex(m=>m.id===editInvId);medicines[idx]=entry;logAudit('EDIT_MED',`Edited: ${name}`);}
  else{medicines.push(entry);logAudit('ADD_MED',`Added: ${name} (${cat})`);}
  closeInvModal();saveData();updateInvCatFilter();renderInv();
  showToast(editInvId?'Medicine updated':'Medicine added successfully','success');
}
function exportInvCSV(){const h=['Name','Category','Supplier','Batch','Mfg','Expiry','Days','Stock','Max','Unit','Stock%','Status','Storage','Reorder','Price(GHS)'];const r=medicines.map(m=>[m.name,m.category,m.supplier||'',m.batch||'',fmtDate(m.mfg),fmtDate(m.expiry),daysTo(m.expiry),m.stock,m.maxStock,m.unit,stockPct(m.stock,m.maxStock)+'%',expiryStatus(m.expiry),m.storage||'',m.reorder||0,(m.price||0).toFixed(2)]);dlCSV([h,...r],'tobipharm_inventory.csv');showToast('Inventory exported','info');}

// ═══════════════════════════════════════════════════
// POS (Laravel SalesController@store)
// ═══════════════════════════════════════════════════
function renderPOS(){
  const search=document.getElementById('pos-search').value.toLowerCase();
  const catF=document.getElementById('pos-cat').value;
  const avail=medicines.filter(m=>expiryStatus(m.expiry)!=='expired'&&m.stock>0&&(!search||m.name.toLowerCase().includes(search)||m.category.toLowerCase().includes(search)||m.batch.toLowerCase().includes(search))&&(!catF||m.category===catF));
  const el=document.getElementById('pos-results');
  if(!avail.length){el.innerHTML=`<div style="padding:24px;text-align:center;color:var(--text3);font-size:13px">No available medicines match your search.</div>`;return;}
  el.innerHTML=avail.map(m=>{const inCart=cart.find(c=>c.medId===m.id);return`<div class="pos-card" onclick="addToCart(${m.id})"><div><div style="font-size:13px;font-weight:500">${m.name}${inCart?`<span style="color:var(--accent);font-size:11px;font-family:var(--mono)"> ×${inCart.qty} in cart</span>`:''}</div><div style="font-size:11px;color:var(--text3);font-family:var(--mono)">${m.category} · ${m.batch} · Exp: ${fmtDate(m.expiry)}</div></div><div style="text-align:right"><div style="font-size:13px;font-family:var(--mono);color:var(--accent)">GHS ${(m.price||0).toFixed(2)}</div><div style="font-size:11px;color:var(--text3)">${m.stock} ${m.unit} left</div></div></div>`;}).join('');
}
function updatePOSCatFilter(){const cats=[...new Set(medicines.map(m=>m.category))].sort();const s=document.getElementById('pos-cat');if(s)s.innerHTML='<option value="">All categories</option>'+cats.map(c=>`<option value="${c}">${c}</option>`).join('');}
function addToCart(medId){const m=medicines.find(x=>x.id===medId);if(!m)return;const e=cart.find(c=>c.medId===medId);if(e){if(e.qty>=m.stock){showToast(`Only ${m.stock} ${m.unit} available`,'error');return;}e.qty++;}else cart.push({medId,name:m.name,unit:m.unit,price:m.price||0,qty:1,maxQty:m.stock});renderCart();renderPOS();}
function changeQty(medId,delta){const idx=cart.findIndex(c=>c.medId===medId);if(idx===-1)return;cart[idx].qty+=delta;if(cart[idx].qty<=0)cart.splice(idx,1);else if(cart[idx].qty>cart[idx].maxQty)cart[idx].qty=cart[idx].maxQty;renderCart();renderPOS();}
function removeFromCart(medId){cart=cart.filter(c=>c.medId!==medId);renderCart();renderPOS();}
function clearCart(){cart=[];const c=document.getElementById('cart-customer');if(c)c.value='';const d=document.getElementById('cart-discount');if(d)d.value='';renderCart();renderPOS();}
function renderCart(){
  const el=document.getElementById('cart-items');
  if(!cart.length){el.innerHTML='<div class="cart-empty">No items yet.<br/>Search and click to add.</div>';document.getElementById('cart-count').textContent='';document.getElementById('checkout-btn').disabled=true;updateCartTotals();return;}
  el.innerHTML=cart.map(c=>`<div class="cart-item"><div class="cart-item-name">${c.name}<div style="font-size:10px;color:var(--text3);font-family:var(--mono)">GHS ${c.price.toFixed(2)} / ${c.unit}</div></div><div style="display:flex;align-items:center;gap:5px"><button class="qty-btn" onclick="changeQty(${c.medId},-1)">−</button><span style="font-size:13px;font-family:var(--mono);min-width:18px;text-align:center">${c.qty}</span><button class="qty-btn" onclick="changeQty(${c.medId},1)">+</button></div><div style="font-size:12px;font-family:var(--mono);min-width:60px;text-align:right">GHS ${(c.price*c.qty).toFixed(2)}</div><button class="cart-remove" onclick="removeFromCart(${c.medId})"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button></div>`).join('');
  document.getElementById('cart-count').textContent=`(${cart.reduce((s,c)=>s+c.qty,0)} items)`;
  document.getElementById('checkout-btn').disabled=false;updateCartTotals();
}
function updateCartTotals(){const sub=cart.reduce((s,c)=>s+(c.price*c.qty),0);const disc=Math.min(100,Math.max(0,parseFloat(document.getElementById('cart-discount').value)||0));const discAmt=sub*(disc/100);const total=sub-discAmt;document.getElementById('cart-subtotal').textContent=ghsFmt(sub);document.getElementById('cart-disc-amt').textContent='– '+ghsFmt(discAmt);document.getElementById('cart-total').textContent=ghsFmt(total);}
function processSale(){
  if(!cart.length)return;
  // DB transaction: validate stock, deduct, create sale record
  for(const c of cart){const m=medicines.find(x=>x.id===c.medId);if(!m||m.stock<c.qty){showToast(`Insufficient stock for ${c.name}`,'error');return;}}
  const sub=cart.reduce((s,c)=>s+(c.price*c.qty),0);
  const disc=Math.min(100,Math.max(0,parseFloat(document.getElementById('cart-discount').value)||0));
  const total=sub-sub*(disc/100);
  const sale={id:'RCP-'+String(nextSaleId++).padStart(4,'0'),date:new Date().toISOString(),customer:document.getElementById('cart-customer').value.trim(),servedBy:currentUser?currentUser.staffId:'–',payment:document.getElementById('cart-payment').value,items:cart.map(c=>({medId:c.medId,name:c.name,qty:c.qty,price:c.price})),subtotal:sub,discount:disc,total};
  sales.unshift(sale);
  cart.forEach(c=>{const m=medicines.find(x=>x.id===c.medId);if(m)m.stock=Math.max(0,m.stock-c.qty);});
  logAudit('SALE',`${sale.id}: ${sale.items.length} item(s), ${ghsFmt(total)} via ${sale.payment}`);
  saveData();showReceipt(sale);clearCart();updateSalesStats();buildHeroBars();
  showToast(`Sale ${sale.id} processed successfully`,'success');
}

// ═══════════════════════════════════════════════════
// SALES STATS
// ═══════════════════════════════════════════════════
function updateSalesStats(){
  const tds=TODAY.toDateString(),ms=TODAY.getMonth()+'-'+TODAY.getFullYear();
  const ts=sales.filter(s=>new Date(s.date).toDateString()===tds);
  const mth=sales.filter(s=>{const d=new Date(s.date);return d.getMonth()+'-'+d.getFullYear()===ms;});
  const tr=ts.reduce((a,x)=>a+x.total,0),mr=mth.reduce((a,x)=>a+x.total,0),ar=sales.reduce((a,x)=>a+x.total,0),avg=sales.length?ar/sales.length:0;
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
  set('ss-today',ghsFmt(tr));set('ss-month',ghsFmt(mr));set('ss-total',ghsFmt(ar));set('ss-avg',ghsFmt(avg));
  set('hs-today',ghsFmt(tr));set('hs-month',ghsFmt(mr));set('hs-all',ghsFmt(ar));set('hs-avg',ghsFmt(avg));
  set('ss-today-s',ts.length+' transaction'+(ts.length!==1?'s':''));
  set('ss-month-s',mth.length+' transaction'+(mth.length!==1?'s':''));
  set('ss-total-s',sales.length+' sales total');
  set('hs-today-s',ts.length+' sale'+(ts.length!==1?'s':''));
  set('hs-month-s',mth.length+' sale'+(mth.length!==1?'s':''));
  set('hs-all-s',sales.length+' sale'+(sales.length!==1?'s':''));
}

// ═══════════════════════════════════════════════════
// SALES HISTORY
// ═══════════════════════════════════════════════════
function renderHistory(){
  const search=document.getElementById('hist-search').value.toLowerCase();
  const from=document.getElementById('hist-from').value;
  const to=document.getElementById('hist-to').value;
  const pmt=document.getElementById('hist-pay').value;
  let data=sales.filter(s=>{
    const ms=!search||s.id.toLowerCase().includes(search)||s.customer.toLowerCase().includes(search)||s.items.some(i=>i.name.toLowerCase().includes(search));
    const df=!from||new Date(s.date)>=new Date(from);
    const dt=!to||new Date(s.date)<=new Date(to+'T23:59:59');
    return ms&&df&&dt&&(!pmt||s.payment===pmt);
  });
  // Cashiers only see their own sales
  if(currentUser&&currentUser.role==='cashier'){data=data.filter(s=>s.servedBy===currentUser.staffId);}
  data.sort((a,b)=>new Date(b.date)-new Date(a.date));
  const tbody=document.getElementById('hist-tbody');
  if(!data.length){tbody.innerHTML=`<tr><td colspan="8"><div class="empty"><p>No sales records match your filters.</p></div></td></tr>`;return;}
  const pmtB=p=>({Cash:'<span class="badge bdg-cash">Cash</span>',MoMo:'<span class="badge bdg-momo">MoMo</span>',Card:'<span class="badge bdg-card">Card</span>',Insurance:'<span class="badge bdg-ins">Insurance</span>'}[p]||`<span class="badge bdg-cash">${p}</span>`);
  const staffName=id=>{const u=users.find(x=>x.staffId===id);return u?u.name.split(' ')[0]:id;};
  tbody.innerHTML=data.map(s=>`<tr>
    <td><span style="font-family:var(--mono);font-size:12px;color:var(--blue)">${s.id}</span></td>
    <td style="font-size:12px;color:var(--text2)">${fmtDT(s.date)}</td>
    <td class="hide-sm">${s.customer||'<span style="color:var(--text3)">Walk-in</span>'}</td>
    <td><div style="font-size:12px">${s.items.map(i=>`${i.qty}× ${i.name}`).join(', ')}</div><div style="font-size:11px;color:var(--text3);font-family:var(--mono)">${s.items.length} item${s.items.length!==1?'s':''}</div></td>
    <td class="hide-sm" style="font-size:12px;color:var(--text2)">${staffName(s.servedBy)}</td>
    <td class="hide-sm">${pmtB(s.payment)}</td>
    <td><div style="font-size:13px;font-weight:500;font-family:var(--mono);color:var(--accent)">${ghsFmt(s.total)}</div>${s.discount>0?`<div style="font-size:11px;color:var(--text3)">${s.discount}% disc.</div>`:''}</td>
    <td style="text-align:right"><div class="actions" style="justify-content:flex-end">
      <button class="icon-btn" onclick="showReceipt(sales.find(x=>x.id==='${s.id}'))" title="View receipt"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z"/></svg></button>
      ${requireAdmin()?`<button class="icon-btn danger" onclick="deleteSale('${s.id}')" title="Delete"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>`:''}
    </div></td>
  </tr>`).join('');
  updateSalesStats();
}
function deleteSale(id){if(!requireAdmin()){showToast('Only admins can delete sales','error');return;}if(!confirm('Delete this sale record? This cannot be undone.'))return;logAudit('DELETE_SALE',`Deleted sale ${id}`);sales=sales.filter(s=>s.id!==id);saveData();renderHistory();showToast('Sale deleted','info');}
function exportSalesCSV(){const h=['Receipt #','Date','Customer','Served By','Payment','Items','Subtotal(GHS)','Discount%','Total(GHS)'];const r=sales.map(s=>[s.id,fmtDT(s.date),s.customer||'Walk-in',s.servedBy||'',s.payment,s.items.map(i=>`${i.qty}x ${i.name}`).join('; '),s.subtotal.toFixed(2),s.discount,s.total.toFixed(2)]);dlCSV([h,...r],'tobipharm_sales.csv');showToast('Sales exported','info');}

// ═══════════════════════════════════════════════════
// RECEIPT
// ═══════════════════════════════════════════════════
function showReceipt(sale){
  if(!sale)return;
  const staffName=users.find(u=>u.staffId===sale.servedBy)?.name||sale.servedBy||'–';
  document.getElementById('receipt-content').innerHTML=`
    <h4>TOBIPHARM</h4>
    <div class="r-sub">Accra, Ghana · info@tobipharm.gh · +233 20 000 0000<br/>Licensed by FDA Ghana · NHIS Accredited</div>
    <hr/><div class="r-row"><span>Receipt #</span><span>${sale.id}</span></div>
    <div class="r-row"><span>Date</span><span>${fmtDT(sale.date)}</span></div>
    <div class="r-row"><span>Customer</span><span>${sale.customer||'Walk-in'}</span></div>
    <div class="r-row"><span>Served by</span><span>${staffName}</span></div>
    <div class="r-row"><span>Payment</span><span>${sale.payment}</span></div>
    <hr/>${sale.items.map(i=>`<div class="r-row"><span>${i.qty}× ${i.name}</span><span>GHS ${(i.price*i.qty).toFixed(2)}</span></div>`).join('')}
    <hr/><div class="r-row"><span>Subtotal</span><span>GHS ${sale.subtotal.toFixed(2)}</span></div>
    ${sale.discount>0?`<div class="r-row"><span>Discount (${sale.discount}%)</span><span>– GHS ${(sale.subtotal*sale.discount/100).toFixed(2)}</span></div>`:''}
    <div class="r-row r-total"><span>TOTAL</span><span>GHS ${sale.total.toFixed(2)}</span></div>
    <hr/><div style="text-align:center;font-size:10px;color:#888;margin-top:6px">Thank you for choosing TOBIPHARM.<br/>Keep medicines out of reach of children.</div>`;
  document.getElementById('receipt-modal').classList.add('open');
}
function closeReceiptModal(){document.getElementById('receipt-modal').classList.remove('open');}

// ═══════════════════════════════════════════════════
// USER MANAGEMENT (Laravel UserController)
// ═══════════════════════════════════════════════════
let editUserId=null;
function renderUsers(){
  const search=document.getElementById('user-search').value.toLowerCase();
  let data=users.filter(u=>!search||u.name.toLowerCase().includes(search)||u.staffId.toLowerCase().includes(search)||u.role.includes(search));
  const tbody=document.getElementById('users-tbody');
  if(!data.length){tbody.innerHTML=`<tr><td colspan="6"><div class="empty"><p>No users found.</p></div></td></tr>`;return;}
  tbody.innerHTML=data.map(u=>`<tr>
    <td><div style="display:flex;align-items:center;gap:10px"><div style="width:30px;height:30px;border-radius:50%;background:${u.color};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;flex-shrink:0">${u.avatar}</div><div><div style="font-weight:500">${u.name}</div><div style="font-size:11px;color:var(--text3)">${u.email||'–'}</div></div></div></td>
    <td><span style="font-family:var(--mono);font-size:12px;color:var(--blue)">${u.staffId}</span></td>
    <td><span class="badge bdg-${u.role}">${u.role}</span></td>
    <td class="hide-sm" style="font-size:12px;color:var(--text2)">${u.lastLogin?fmtDT(u.lastLogin):'Never'}</td>
    <td><span class="badge ${u.status==='active'?'bdg-active':'bdg-inactive'}">${u.status}</span></td>
    <td style="text-align:right"><div class="actions" style="justify-content:flex-end">
      <button class="icon-btn" onclick="openEditUser(${u.id})" title="Edit"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
      ${u.id!==currentUser?.id?`<button class="icon-btn danger" onclick="toggleUserStatus(${u.id})" title="${u.status==='active'?'Deactivate':'Activate'}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="${u.status==='active'?'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z':'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z'}"/></svg></button>`:''}
    </div></td>
  </tr>`).join('');
  document.getElementById('adm-users').textContent=users.filter(u=>u.status==='active').length;
}
function openAddUserModal(){editUserId=null;document.getElementById('user-modal-title').textContent='Add user';['u-name','u-id','u-pw','u-email'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});document.getElementById('u-role').value='cashier';document.getElementById('u-status').value='active';document.getElementById('user-modal').classList.add('open');}
function openEditUser(id){const u=users.find(x=>x.id===id);if(!u)return;editUserId=id;document.getElementById('user-modal-title').textContent='Edit user';document.getElementById('u-name').value=u.name;document.getElementById('u-id').value=u.staffId;document.getElementById('u-pw').value='';document.getElementById('u-email').value=u.email||'';document.getElementById('u-role').value=u.role;document.getElementById('u-status').value=u.status;document.getElementById('user-modal').classList.add('open');}
function closeUserModal(){document.getElementById('user-modal').classList.remove('open');}
function saveUserModal(){
  const name=document.getElementById('u-name').value.trim(),staffId=document.getElementById('u-id').value.trim(),pw=document.getElementById('u-pw').value,role=document.getElementById('u-role').value;
  if(!name||!staffId){showToast('Name and Staff ID are required','error');return;}
  if(!editUserId&&!pw){showToast('Password required for new users','error');return;}
  if(pw&&pw.length<6){showToast('Password must be at least 6 characters','error');return;}
  if(!editUserId&&users.find(u=>u.staffId===staffId)){showToast('Staff ID already exists','error');return;}
  const colors=['linear-gradient(135deg,#b57dff,#4da6ff)','linear-gradient(135deg,#4da6ff,#00c98d)','linear-gradient(135deg,#e5a11a,#f0883e)','linear-gradient(135deg,#00c98d,#4da6ff)','linear-gradient(135deg,#f85149,#b57dff)'];
  const avatar=name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
  if(editUserId){
    const idx=users.findIndex(u=>u.id===editUserId);
    users[idx]={...users[idx],name,staffId,role,email:document.getElementById('u-email').value.trim(),status:document.getElementById('u-status').value,...(pw?{password:pw}:{})};
    logAudit('EDIT_USER',`Edited user: ${name} (${staffId})`);
  }else{
    users.push({id:nextUserId++,name,staffId,role,password:pw,email:document.getElementById('u-email').value.trim(),status:document.getElementById('u-status').value,avatar,color:colors[nextUserId%colors.length],lastLogin:null});
    logAudit('ADD_USER',`Added new user: ${name} (${staffId}) as ${role}`);
  }
  closeUserModal();saveData();renderUsers();
  showToast(editUserId?'User updated':'User created successfully','success');
}
function toggleUserStatus(id){
  const u=users.find(x=>x.id===id);if(!u)return;
  u.status=u.status==='active'?'inactive':'active';
  logAudit('EDIT_USER',`${u.status==='active'?'Activated':'Deactivated'} user: ${u.name}`);
  saveData();renderUsers();
  showToast(`User ${u.status==='active'?'activated':'deactivated'}`,'info');
}

// ═══════════════════════════════════════════════════
// AUDIT LOG
// ═══════════════════════════════════════════════════
const auditColors={LOGIN:'green',LOGOUT:'blue',ADD_MED:'green',EDIT_MED:'blue',DELETE_MED:'red',SALE:'green',ADD_USER:'purple',EDIT_USER:'amber',DELETE_SALE:'red',default:'blue'};
function renderAudit(){
  const search=document.getElementById('audit-search').value.toLowerCase();
  const type=document.getElementById('audit-type').value;
  let data=auditLog.filter(a=>(!search||a.details.toLowerCase().includes(search)||a.user.toLowerCase().includes(search))&&(!type||a.action===type));
  const tbody=document.getElementById('audit-tbody');
  if(!data.length){tbody.innerHTML=`<tr><td colspan="4"><div class="empty"><p>No audit entries match your filters.</p></div></td></tr>`;return;}
  tbody.innerHTML=data.map(a=>{const col=auditColors[a.action]||'blue';return`<tr>
    <td style="font-size:11px;font-family:var(--mono);color:var(--text3);white-space:nowrap">${fmtDT(a.time)}</td>
    <td><div style="font-size:12px;font-weight:500">${a.user}</div><div style="font-size:11px;color:var(--text3);font-family:var(--mono)">${a.staffId}</div></td>
    <td><span class="badge" style="background:var(--${col==='green'?'accent':col}-dim);color:var(--${col==='green'?'accent':col});border:1px solid rgba(0,0,0,.1)">${a.action}</span></td>
    <td style="font-size:13px;color:var(--text2)">${a.details}</td>
  </tr>`;}).join('');
}
function renderAdminPanel(){
  renderAudit();
  const ar=sales.reduce((a,x)=>a+x.total,0);
  document.getElementById('adm-users').textContent=users.filter(u=>u.status==='active').length;
  document.getElementById('adm-sales').textContent=sales.length;
  document.getElementById('adm-rev').textContent=ghsFmt(ar);
  // Mini audit in admin panel
  const mini=document.getElementById('admin-audit-mini');
  const recent=auditLog.slice(0,5);
  if(!recent.length){mini.innerHTML='<div style="padding:16px;text-align:center;font-size:12px;color:var(--text3)">No activity yet.</div>';return;}
  const col=a=>auditColors[a.action]||'blue';
  mini.innerHTML=recent.map(a=>`<div class="audit-item"><div class="audit-dot ${col(a)}"></div><div><div class="audit-text" style="font-size:12px">${a.details}</div><div class="audit-meta">${a.user} · ${fmtDT(a.time)}</div></div></div>`).join('');
}

// ═══════════════════════════════════════════════════
// ADMIN UTILS
// ═══════════════════════════════════════════════════
function resetData(){if(!confirm('Reset ALL data to demo defaults? This will erase all changes.'))return;resetToSeed();renderInv();updateSalesStats();showToast('Data reset to demo defaults','info');logAudit('RESET','Admin reset all data to seed defaults');saveData();}
function exportAll(){exportInvCSV();setTimeout(exportSalesCSV,500);}

// ═══════════════════════════════════════════════════
// MOBILE SIDEBAR
// ═══════════════════════════════════════════════════
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open');document.getElementById('sidebarOverlay').classList.toggle('open');}
function closeSidebar(){document.getElementById('sidebar').classList.remove('open');document.getElementById('sidebarOverlay').classList.remove('open');}

// ═══════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════
loadData();
// If there's a saved session (not implemented, always show login)
document.getElementById('login-screen').style.display='flex';
document.getElementById('main-area').style.display='none';
