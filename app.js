// app.js - STUDENT LOGIC ONLY
// Welcome, Dashboard, Quiz, JAMB Modes, Notes, Progress, Weak Points

let currentExam = 'WAEC';
let selectedSubjects = ['Biology'];
let jambMode = 'full';
let jambSelected = ['English'];
let quiz = [], qIndex = 0, score = 0, timerInt = null, timeLeft = 0, weakStats = {};
let questionAnswered = false;

// SAFE HELPER: returns element or null, never crashes
function el(id){ return document.getElementById(id); }
function safeToggle(id, hide){
  let e = el(id);
  if(e) e.classList.toggle('hidden', hide);
}

function pickExam(e, b){
  currentExam = e;
  document.querySelectorAll('.exam-btn').forEach(x=>x.classList.remove('active'));
  if(b) b.classList.add('active');
  let wArea = el('waecNecoArea');
  if(wArea) wArea.classList.toggle('hidden', e==='JAMB');
  safeToggle('jambArea', e!=='JAMB');
}

function renderSubjects(){
  let listEl = el('subjectList');
  if(listEl){
    listEl.innerHTML = '';
    subjects.forEach(s=>{
      let b = document.createElement('button');
      b.className = 'sub-btn' + (selectedSubjects.includes(s) ? ' active' : '');
      b.innerText = s;
      b.onclick = ()=>{
        if(selectedSubjects.includes(s)) selectedSubjects = selectedSubjects.filter(x=>x!==s);
        else selectedSubjects.push(s);
        renderSubjects();
      };
      listEl.appendChild(b);
    });
  }
  let jel = el('jambSubjects');
  if(jel){
    jel.innerHTML = '';
    subjects.forEach(s=>{
      let b = document.createElement('button');
      b.className = 'sub-btn' + (jambSelected.includes(s) ? ' active' : '');
      b.innerText = s;
      b.onclick = ()=>{
        if(s==='English') return;
        if(jambSelected.includes(s)) jambSelected = jambSelected.filter(x=>x!==s);
        else jambSelected.push(s);
        renderSubjects();
      };
      jel.appendChild(b);
    });
  }
}

function setJambMode(m){
  jambMode = m;
  document.querySelectorAll('#jambArea .cat-btn').forEach(x=>x.classList.remove('active'));
  if(typeof event !== 'undefined' && event && event.target) event.target.classList.add('active');
  safeToggle('jambTimeBox', m!=='flex');
  if(m==='full') jambSelected = ['English'];
  renderSubjects();
}

function goToDashboard(){
  safeToggle('welcomePage', true);
  let d = el('dashboard');
  if(d) d.classList.remove('hidden');
  updateStats();
  if(typeof showBottomNav === 'function') showBottomNav(true);
  if(typeof setNavActive === 'function') setNavActive('home');
  if(typeof checkAdmin === 'function') checkAdmin();
}

function backHome(){
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  let d = el('dashboard');
  if(d) d.classList.remove('hidden');
  updateStats();
  if(typeof showBottomNav === 'function') showBottomNav(true);
  if(typeof setNavActive === 'function') setNavActive('home');
}

function showSection(id){
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  safeToggle('welcomePage', true);
  let sec = el(id);
  if(sec) sec.classList.remove('hidden');
  if(id==='myNotesBox') renderMyNotes();
  if(id==='studyNotesBox') renderStudyNotes();
  if(id==='reviewBox') renderReview();
  if(id==='progressBox') syncProgressBox();
}

function getQuestionCount(total){
  let sel = el('questionCount');
  if(!sel) return total;
  let v = sel.value;
  if(v === 'all') return total;
  let n = parseInt(v) || 10;
  return Math.min(n, total);
}

function startQuiz(){
  let pool = [], totalTime = 0;
  let allQ = getQ();
  if(currentExam==='JAMB'){
    if(jambMode==='full' || jambMode==='flex'){
      if(jambSelected.length < 4){ alert('For Full JAMB pick English + 3 others = 4 subjects'); return; }
      let eng = [...(allQ['English']||[])].sort(()=>Math.random()-0.5).slice(0,60);
      pool.push(...eng);
      jambSelected.filter(s=>s!=='English').forEach(s=>{
        pool.push(...[...(allQ[s]||[])].sort(()=>Math.random()-0.5).slice(0,40));
      });
      totalTime = jambMode==='full' ? 7200 : parseInt((el('jambTime') ? el('jambTime').value : 120)||120)*60;
    } else if(jambMode==='custom'){
      if(jambSelected.length < 2 || jambSelected.length > 4){ alert('Pick 2 to 4 subjects'); return; }
      jambSelected.forEach(s=>{
        pool.push(...[...(allQ[s]||[])].sort(()=>Math.random()-0.5).slice(0,10));
      });
      totalTime = 1800;
    } else {
      pool = [...(allQ[jambSelected[0]]||[])];
      totalTime = 900;
    }
  } else {
    if(!selectedSubjects.length){ alert('Pick at least 1 subject'); return; }
    selectedSubjects.forEach(s=>{ pool.push(...(allQ[s]||[])); });
    totalTime = pool.length * 30;
  }
  if(!pool.length){ alert('No questions yet for this subject. Admin will add soon.'); return; }

  // Shuffle questions AND shuffle options inside each question
  let shuffled = pool.sort(()=>Math.random()-0.5).map(q=>{
    let opts = q.o.map((text, idx) => ({text: text, correct: idx === q.a}));
    for(let i = opts.length - 1; i > 0; i--){
      let j = Math.floor(Math.random() * (i + 1));
      let tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp;
    }
    return {
      q: q.q,
      o: opts.map(x=>x.text),
      a: opts.findIndex(x=>x.correct),
      ex: q.ex,
      topic: q.topic,
      img: q.img
    };
  });

  // Apply Number of Questions for WAEC / NECO / Single / Custom - Full JAMB keeps 180
  if(!(currentExam==='JAMB' && (jambMode==='full' || jambMode==='flex'))){
    let limit = getQuestionCount(shuffled.length);
    quiz = shuffled.slice(0, limit);
    totalTime = quiz.length * 30;
    if(currentExam==='JAMB' && jambMode==='custom') totalTime = 1800;
  } else {
    quiz = shuffled;
  }

  qIndex = 0; score = 0; weakStats = {}; timeLeft = totalTime;
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  safeToggle('welcomePage', true);
  let qb = el('quizBox');
  if(qb) qb.classList.remove('hidden');
  let qt = el('quizTitle');
  if(qt) qt.innerText = currentExam + ' Quiz';
  clearInterval(timerInt);
  timerInt = setInterval(updateTimer, 1000);
  updateTimer();
  loadQ();
}

function updateTimer(){
  let h = Math.floor(timeLeft/3600), m = Math.floor((timeLeft%3600)/60), s = timeLeft%60;
  let tt = el('timerText');
  if(tt) tt.innerText = 'Time Left: ' + h + ':' + (m<10?'0':'')+m + ':' + (s<10?'0':'')+s;
  if(timeLeft <= 0){ clearInterval(timerInt); finishQuiz(); }
  timeLeft--;
}

function loadQ(){
  let cur = quiz[qIndex];
  if(!cur) return;
  questionAnswered = false;
  let qc = el('qCount');
  if(qc) qc.innerText = 'Question ' + (qIndex+1) + ' / ' + quiz.length + ' | Score: ' + score;
  let qEl = el('question');
  if(qEl) qEl.innerText = cur.q;
  let qImg = el('qImage');
  if(qImg){
    if(cur.img){ qImg.src = cur.img; qImg.style.display = 'block'; }
    else { qImg.style.display = 'none'; qImg.removeAttribute('src'); }
  }
  safeToggle('explainBox', true);
  safeToggle('nextBtn', true);
  let box = el('options');
  if(!box) return;
  box.innerHTML = '';
  cur.o.forEach((opt,i)=>{
    let b = document.createElement('button');
    b.className = 'opt';
    b.type = 'button';
    b.innerText = opt;
    b.onclick = ()=>{
      if(questionAnswered) return;
      questionAnswered = true;
      box.querySelectorAll('button').forEach(x=>x.disabled = true);
      let topic = cur.topic || 'General';
      if(!weakStats[topic]) weakStats[topic] = {total:0, correct:0};
      weakStats[topic].total++;
      if(i===cur.a){ score++; weakStats[topic].correct++; b.style.background = '#D1FAE5'; }
      else { b.style.background = '#FEE2E2'; }
      let exT = el('explainText');
      if(exT) exT.innerText = cur.ex || '';
      let exB = el('explainBox');
      if(exB) exB.classList.remove('hidden');
      let nb = el('nextBtn');
      if(nb) nb.classList.remove('hidden');
    };
    box.appendChild(b);
  });
}

function nextQ(){
  if(!questionAnswered){
    let cur = quiz[qIndex];
    if(cur){
      let topic = cur.topic || 'General';
      if(!weakStats[topic]) weakStats[topic] = {total:0, correct:0};
      weakStats[topic].total++;
      questionAnswered = true;
    }
  }
  if(qIndex < quiz.length-1){ qIndex++; loadQ(); }
  else finishQuiz();
}

function finishQuiz(){
  clearInterval(timerInt);
  if(!questionAnswered && quiz.length > 0){
    let cur = quiz[qIndex];
    if(cur){
      let topic = cur.topic || 'General';
      if(!weakStats[topic]) weakStats[topic] = {total:0, correct:0};
      weakStats[topic].total++;
    }
  }
  safeToggle('quizBox', true);
  let rb = el('resultBox');
  if(rb) rb.classList.remove('hidden');
  let st = el('scoreText');
  if(st) st.innerText = 'You scored ' + score + ' / ' + quiz.length;
  let sd = el('scoreDetail');
  if(sd) sd.innerText = currentExam + ' • ' + (currentExam==='JAMB' ? jambSelected.join(', ') : selectedSubjects.join(', '));
  let sm = el('scoreMsg');
  if(sm) sm.innerText = score >= quiz.length*0.8 ? 'Excellent! Exam ready' : score >= quiz.length*0.5 ? 'Good! Keep pushing' : 'Keep studying';
  let weakList = [];
  for(let t in weakStats){
    let pct = weakStats[t].total > 0 ? (weakStats[t].correct / weakStats[t].total * 100) : 0;
    if(pct < 100) weakList.push(t + ' — You got ' + Math.round(pct) + '% in this topic');
  }
  let weakest = '';
  let low = 101;
  for(let t in weakStats){
    let pct = weakStats[t].total > 0 ? (weakStats[t].correct / weakStats[t].total * 100) : 0;
    if(pct < low){ low = pct; weakest = t; }
  }
  let weakBox = el('weakBox');
  let weakHtml = '';
  if(score === quiz.length){
    weakHtml = '<b>Great!</b> No weak point found.';
  } else if(weakList.length > 0){
    weakHtml = '<b>Weak Points to Review:</b><br>• ' + weakList.join('<br>• ') + '<br><br><span>Go to Study Notes and revise these topics.</span>';
  } else {
    let fallbackTopics = currentExam === 'JAMB' ? jambSelected.join(', ') : selectedSubjects.join(', ');
    weakHtml = '<b>Weak Points to Review:</b><br>• ' + fallbackTopics + ' — You got ' + score + '/' + quiz.length + '. Review all topics in Study Notes.';
  }
  if(weakBox) weakBox.innerHTML = weakHtml;
  let best = parseInt(localStorage.getItem('bestScore')||'0');
  if(score > best) localStorage.setItem('bestScore', score);
  localStorage.setItem('lastReview', currentExam + ' — ' + score + '/' + quiz.length + ' on ' + new Date().toLocaleDateString() + ' | Weak: ' + (weakest||'None'));
  localStorage.setItem('lastWeak', weakest||'None');
  let attempted = parseInt(localStorage.getItem('attempted')||'0') + quiz.length;
  localStorage.setItem('attempted', attempted);
  updateStats();
}

function saveMyNote(){
  let subEl = el('myNoteSubject');
  let topicEl = el('myNoteTopic');
  let txtEl = el('myNoteText');
  if(!subEl || !topicEl || !txtEl) return;
  let sub = subEl.value;
  let topic = topicEl.value.trim();
  let txt = txtEl.value.trim();
  if(!txt){ alert('Write a note'); return; }
  let n = getMyNotes();
  n.unshift({sub, topic, txt});
  localStorage.setItem('prevailMyNotes', JSON.stringify(n));
  txtEl.value = '';
  renderMyNotes(); updateStats();
}

function renderMyNotes(){
  let list = el('myNotesList');
  if(!list) return;
  let n = getMyNotes();
  list.innerHTML = !n.length ? '<p style="color:#888">No notes yet.</p>' : n.map(x=>'<div class="note-item"><b>'+x.sub+' • '+x.topic+'</b><br>'+x.txt+'</div>').join('');
}

function renderStudyNotes(){
  let catEl = el('studyCat');
  let subSel = el('studySub');
  let listEl = el('studyNotesList');
  if(!catEl || !subSel || !listEl) return;
  let cat = catEl.value;
  let list = cats[cat];
  if(!list) return;
  let currentSub = subSel.value;
  subSel.innerHTML = list.map(s=>'<option>'+s+'</option>').join('');
  if(currentSub && list.includes(currentSub)) subSel.value = currentSub;
  let sub = subSel.value;
  let notes = getStudy().filter(x=>x.sub===sub);
  listEl.innerHTML = !notes.length ? '<p style="color:#888">No study notes yet for '+sub+'. Admin will add soon.</p>' : notes.map(x=>'<div class="note-item"><b>'+x.topic+'</b><br>'+x.text+'</div>').join('');
}

function renderReview(){
  let rt = el('reviewText');
  if(rt) rt.innerText = localStorage.getItem('lastReview') || 'No quiz yet.';
  let wr = el('weakReview');
  if(wr) wr.innerHTML = '<div class="note-item"><b>Weak Point:</b> ' + (localStorage.getItem('lastWeak')||'None') + '</div>';
}

function syncProgressBox(){
  let bs = el('bestScore2');
  if(bs) bs.innerText = localStorage.getItem('bestScore') || '0';
  let nc = el('notesCount2');
  if(nc) nc.innerText = getMyNotes().length;
  let sv = el('streakVal2');
  if(sv) sv.innerText = localStorage.getItem('streak') || '1';
  let attempted = parseInt(localStorage.getItem('attempted')||'0');
  let pct = Math.min(100, Math.round(attempted/180*100));
  let pf = el('progressFill2');
  if(pf) pf.style.width = pct + '%';
  let pt = el('progressText2');
  if(pt) pt.innerText = pct + '% covered';
}

function showStreak(){
  alert('Your streak: ' + (localStorage.getItem('streak')||'1') + ' days! Come back daily to keep it.');
}

function updateStats(){
  let bs = el('bestScore');
  if(bs) bs.innerText = localStorage.getItem('bestScore') || '0';
  let nc = el('notesCount');
  if(nc) nc.innerText = getMyNotes().length;
  let attempted = parseInt(localStorage.getItem('attempted')||'0');
  let pct = Math.min(100, Math.round(attempted/180*100));
  let pf = el('progressFill');
  if(pf) pf.style.width = pct + '%';
  let pt = el('progressText');
  if(pt) pt.innerText = pct + '% covered';
  let streak = localStorage.getItem('streak') || '1';
  let sv = el('streakVal');
  if(sv) sv.innerText = streak;
  syncProgressBox();
}

// INIT - runs when page loads
function initApp(){
  try{
    let mySub = el('myNoteSubject');
    if(mySub && typeof subjects !== 'undefined') mySub.innerHTML = subjects.map(s=>'<option>'+s+'</option>').join('');
    renderSubjects();
    updateStats();
    renderStudyNotes();
  }catch(e){ console.log('init error', e); }
}
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
