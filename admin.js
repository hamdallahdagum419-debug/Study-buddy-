// admin.js - Matches YOUR adminBox HTML - Hashed Password Version
async function hashPassword(text){
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}
function isAdminLoggedIn(){ return localStorage.getItem('prevailAdminSession')==='yes'; }
function checkAdmin(){
  let btn = document.getElementById('adminBtn');
  if(btn) btn.style.display = isAdminLoggedIn() ? 'block' : 'none';
}
async function openAdmin(){
  showSection('adminBox');
  let hasHash = localStorage.getItem('prevailAdminHash');
  let loginDiv = document.getElementById('adminLogin');
  let panelDiv = document.getElementById('adminPanel');
  if(!hasHash){
    if(loginDiv) loginDiv.classList.remove('hidden');
    if(panelDiv) panelDiv.classList.add('hidden');
    document.getElementById('adminPin').placeholder = 'Create Admin PIN (first time, min 6 chars)';
    return;
  }
  if(isAdminLoggedIn()){
    if(loginDiv) loginDiv.classList.add('hidden');
    if(panelDiv) panelDiv.classList.remove('hidden');
  } else {
    if(loginDiv) loginDiv.classList.remove('hidden');
    if(panelDiv) panelDiv.classList.add('hidden');
  }
  renderAdminLists();
  checkAdmin();
}
async function adminLogin(){
  let pinEl = document.getElementById('adminPin');
  let pin = pinEl ? pinEl.value.trim() : '';
  if(!pin){ alert('Enter PIN'); return; }
  if(pin.length < 6){ alert('PIN must be at least 6 characters'); return; }
  let hasHash = localStorage.getItem('prevailAdminHash');
  let hash = await hashPassword(pin);
  if(!hasHash){
    localStorage.setItem('prevailAdminHash', hash);
    localStorage.setItem('prevailAdminSession', 'yes');
    alert('Admin PIN created. You are logged in.');
  } else {
    if(hash !== hasHash){ alert('Wrong PIN'); return; }
    localStorage.setItem('prevailAdminSession', 'yes');
  }
  if(pinEl) pinEl.value = '';
  document.getElementById('adminLogin').classList.add('hidden');
  document.getElementById('adminPanel').classList.remove('hidden');
  renderAdminLists();
  checkAdmin();
}
function adminLogout(){
  localStorage.removeItem('prevailAdminSession');
  alert('Admin logged out');
  checkAdmin();
  backHome();
}
async function adminChangePassword(){
  let oldPw = prompt('Enter current PIN:');
  if(!oldPw) return;
  let oldHash = await hashPassword(oldPw);
  if(oldHash !== localStorage.getItem('prevailAdminHash')){ alert('Wrong current PIN'); return; }
  let newPw = prompt('Enter new PIN (min 6 characters):');
  if(!newPw || newPw.length < 6){ alert('PIN must be at least 6 characters'); return; }
  let c = prompt('Confirm new PIN:');
  if(newPw !== c){ alert('PINs do not match'); return; }
  localStorage.setItem('prevailAdminHash', await hashPassword(newPw));
  alert('PIN changed successfully');
}
function adminAddQ(){
  let sub = document.getElementById('adminQSub')?.value;
  let topic = document.getElementById('adminQTopic')?.value.trim() || 'General';
  let q = document.getElementById('adminQ')?.value.trim();
  let optsRaw = document.getElementById('adminOpts')?.value.trim();
  let ans = parseInt(document.getElementById('adminAns')?.value || '1') - 1;
  let ex = document.getElementById('adminEx')?.value.trim() || '';
  let img = document.getElementById('adminQImg')?.value.trim() || '';
  if(!q || !optsRaw){ alert('Fill question and options'); return; }
  let opts = optsRaw.split(',').map(s=>s.trim()).filter(Boolean);
  if(opts.length !== 4){ alert('Enter exactly 4 options separated by commas, e.g. A,B,C,D'); return; }
  if(ans < 0 || ans > 3){ alert('Correct Answer Number must be 1-4'); return; }
  let all = getQ();
  if(!all[sub]) all[sub] = [];
  all[sub].push({q:q, o:opts, a:ans, ex:ex, topic:topic, img:img || undefined});
  localStorage.setItem('prevailQs', JSON.stringify(all));
  document.getElementById('adminMsg').innerText = 'Question added to ' + sub;
  ['adminQ','adminOpts','adminEx','adminQImg'].forEach(id=>{ let e=document.getElementById(id); if(e) e.value=''; });
  renderAdminLists();
}
function adminAddNote(){
  let cat = document.getElementById('adminNcat')?.value || 'Science';
  let sub = document.getElementById('adminNsub')?.value;
  let topic = document.getElementById('adminNtopic')?.value.trim();
  let text = document.getElementById('adminNtext')?.value.trim();
  if(!topic || !text){ alert('Fill topic and note'); return; }
  let notes = getStudy();
  notes.unshift({cat:cat, sub:sub, topic:topic, text:text});
  localStorage.setItem('prevailStudy', JSON.stringify(notes));
  document.getElementById('adminMsg').innerText = 'Study Note added to ' + sub;
  document.getElementById('adminNtopic').value = '';
  document.getElementById('adminNtext').value = '';
  renderAdminLists();
}
function renderAdminLists(){
  let qs = document.getElementById('adminQSub');
  if(qs && typeof subjects !== 'undefined') qs.innerHTML = subjects.map(s=>`<option>${s}</option>`).join('');
  let ns = document.getElementById('adminNsub');
  if(ns && typeof subjects !== 'undefined') ns.innerHTML = subjects.map(s=>`<option>${s}</option>`).join('');
  let panel = document.getElementById('adminPanel');
  if(panel && !document.getElementById('adminExtraBtns')){
    let div = document.createElement('div');
    div.id = 'adminExtraBtns';
    div.style.cssText = 'display:flex;gap:8px;margin:10px 0;';
    div.innerHTML = `<button class="btn-light" style="flex:1;" onclick="adminChangePassword()">Change PIN</button><button class="btn-light" style="flex:1;background:#FEE2E2;color:#991B1B;" onclick="adminLogout()">Logout</button>`;
    panel.prepend(div);
  }
}
