// admin.js - ADMIN ONLY - Hashed Password Version
// No plain password is stored in this file.
// Password is stored only as SHA-256 hash in localStorage.

// --- HASH HELPER ---
async function hashPassword(text){
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function isAdminLoggedIn(){
  return localStorage.getItem('prevailAdminSession') === 'yes';
}

function checkAdmin(){
  let btn = document.getElementById('adminBtn');
  if(btn) btn.style.display = isAdminLoggedIn() ? 'block' : 'none';
}

// --- OPEN ADMIN ---
async function openAdmin(){
  let hasHash = localStorage.getItem('prevailAdminHash');
  if(!hasHash){
    // FIRST TIME SETUP - Create password
    let pw1 = prompt('Create Admin Password (first time setup):');
    if(!pw1 || pw1.length < 6){ alert('Password must be at least 6 characters'); return; }
    let pw2 = prompt('Confirm Admin Password:');
    if(pw1 !== pw2){ alert('Passwords do not match'); return; }
    let hash = await hashPassword(pw1);
    localStorage.setItem('prevailAdminHash', hash);
    localStorage.setItem('prevailAdminSession', 'yes');
    alert('Admin password created. You are now logged in as Admin.');
  } else if(!isAdminLoggedIn()){
    let pw = prompt('Enter Admin Password:');
    if(!pw) return;
    let hash = await hashPassword(pw);
    if(hash !== hasHash){ alert('Wrong password'); return; }
    localStorage.setItem('prevailAdminSession', 'yes');
  }
  showSection('adminBox');
  renderAdminLists();
  checkAdmin();
}

function adminLogout(){
  localStorage.removeItem('prevailAdminSession');
  alert('Admin logged out');
  checkAdmin();
  backHome();
}

function adminChangePassword(){
  (async ()=>{
    let oldPw = prompt('Enter current Admin Password:');
    if(!oldPw) return;
    let oldHash = await hashPassword(oldPw);
    if(oldHash !== localStorage.getItem('prevailAdminHash')){ alert('Wrong current password'); return; }
    let newPw = prompt('Enter new Admin Password (min 6 characters):');
    if(!newPw || newPw.length < 6){ alert('Password must be at least 6 characters'); return; }
    let confirmPw = prompt('Confirm new Admin Password:');
    if(newPw !== confirmPw){ alert('Passwords do not match'); return; }
    let newHash = await hashPassword(newPw);
    localStorage.setItem('prevailAdminHash', newHash);
    alert('Admin password changed successfully');
  })();
}

// --- ADMIN: QUESTIONS ---
function adminAddQuestion(){
  let sub = document.getElementById('adminSub')?.value;
  let topic = document.getElementById('adminTopic')?.value.trim() || 'General';
  let q = document.getElementById('adminQ')?.value.trim();
  let o1 = document.getElementById('adminO1')?.value.trim();
  let o2 = document.getElementById('adminO2')?.value.trim();
  let o3 = document.getElementById('adminO3')?.value.trim();
  let o4 = document.getElementById('adminO4')?.value.trim();
  let correct = parseInt(document.getElementById('adminCorrect')?.value || '0');
  let ex = document.getElementById('adminEx')?.value.trim() || '';

  if(!q || !o1 || !o2 || !o3 || !o4){ alert('Fill question and all 4 options'); return; }
  if(!sub){ alert('Pick a subject'); return; }

  let all = getQ();
  if(!all[sub]) all[sub] = [];
  all[sub].push({q:q, o:[o1,o2,o3,o4], a:correct, ex:ex, topic:topic});
  localStorage.setItem('prevailQs', JSON.stringify(all));
  alert('Question added to ' + sub);
  ['adminQ','adminTopic','adminO1','adminO2','adminO3','adminO4','adminEx'].forEach(id=>{
    let e = document.getElementById(id); if(e) e.value = '';
  });
  renderAdminLists();
}

function adminDeleteQuestion(sub, index){
  if(!confirm('Delete this question?')) return;
  let all = getQ();
  if(all[sub]) all[sub].splice(index, 1);
  localStorage.setItem('prevailQs', JSON.stringify(all));
  renderAdminLists();
}

// --- ADMIN: STUDY NOTES ---
function adminAddNote(){
  let cat = document.getElementById('adminNoteCat')?.value || 'Science';
  let sub = document.getElementById('adminNoteSub')?.value;
  let topic = document.getElementById('adminNoteTopic')?.value.trim();
  let text = document.getElementById('adminNoteText')?.value.trim();
  if(!topic || !text){ alert('Fill topic and note text'); return; }
  if(!sub){ alert('Pick a subject'); return; }

  let notes = getStudy();
  notes.unshift({cat:cat, sub:sub, topic:topic, text:text});
  localStorage.setItem('prevailStudy', JSON.stringify(notes));
  alert('Study Note added to ' + sub);
  let t = document.getElementById('adminNoteTopic'); if(t) t.value = '';
  let tx = document.getElementById('adminNoteText'); if(tx) tx.value = '';
  renderAdminLists();
}

function adminDeleteNote(index){
  if(!confirm('Delete this study note?')) return;
  let notes = getStudy();
  notes.splice(index, 1);
  localStorage.setItem('prevailStudy', JSON.stringify(notes));
  renderAdminLists();
}

function adminClearNotes(){
  if(!confirm('Clear ALL custom study notes? Default notes will return.')) return;
  localStorage.removeItem('prevailStudy');
  renderAdminLists();
}

// --- ADMIN: RENDER LISTS ---
function renderAdminLists(){
  // Subject dropdowns in Admin
  let subSel = document.getElementById('adminSub');
  if(subSel && typeof subjects !== 'undefined') subSel.innerHTML = subjects.map(s=>`<option>${s}</option>`).join('');

  let noteSub = document.getElementById('adminNoteSub');
  if(noteSub && typeof subjects !== 'undefined') noteSub.innerHTML = subjects.map(s=>`<option>${s}</option>`).join('');

  // Question count
  let qCount = document.getElementById('adminQCount');
  if(qCount){
    let all = getQ();
    let total = 0;
    for(let k in all) total += all[k].length;
    qCount.innerText = 'Total Questions: ' + total;
  }

  // Questions list - show first 20 to keep page fast
  let qList = document.getElementById('adminQList');
  if(qList){
    let all = getQ();
    let html = '';
    let shown = 0;
    for(let sub in all){
      for(let i = 0; i < all[sub].length; i++){
        if(shown >= 20) break;
        html += `<div style="background:#f5f7fa;padding:10px;border-radius:10px;margin-bottom:8px;"><b>${sub}</b> - ${all[sub][i].q.substring(0,60)}... <button onclick="adminDeleteQuestion('${sub}',${i})" style="color:red;background:none;border:none;cursor:pointer;">Delete</button></div>`;
        shown++;
      }
      if(shown >= 20) break;
    }
    qList.innerHTML = html || '<p>No questions yet.</p>';
  }

  // Notes list
  let nList = document.getElementById('adminNoteList');
  if(nList){
    let notes = getStudy();
    nList.innerHTML = notes.slice(0,20).map((n,i)=>`<div style="background:#FFF8E1;padding:10px;border-radius:10px;margin-bottom:8px;"><b>${n.sub} • ${n.topic}</b> <button onclick="adminDeleteNote(${i})" style="color:red;background:none;border:none;cursor:pointer;">Delete</button></div>`).join('') || '<p>No notes yet.</p>';
  }
}

// --- ADMIN: RESET ---
function adminResetAll(){
  if(!confirm('Reset ALL data? This will clear questions, notes and progress.')) return;
  if(!confirm('Are you sure? This cannot be undone.')) return;
  localStorage.removeItem('prevailQs');
  localStorage.removeItem('prevailStudy');
  localStorage.removeItem('prevailMyNotes');
  localStorage.removeItem('bestScore');
  localStorage.removeItem('attempted');
  localStorage.removeItem('lastReview');
  alert('All data reset to default');
  renderAdminLists();
}
