// app.js - STUDENT LOGIC - Fixed to match New Index
// Divisions -> Subjects -> Topics -> Notes / Quiz
// Settings: Mode, SubjectCount, QuestionCount, Explanation, NotesView

// ===== SETTINGS - DEFAULT + STUDENT PREFERENCE =====
const DEFAULT_SETTINGS = {
  mode: "medium",
  subjectCount: 1,
  questionCount: 10,
  showExplanation: true,
  notesView: "page-wise"
};
let SETTINGS = { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem("studyBuddySettings") || "{}")) };
function saveSettings(){ localStorage.setItem("studyBuddySettings", JSON.stringify(SETTINGS)); updateSettingsSummary(); }
function updateSettingsSummary(){
  const s = document.getElementById("settingsSummary");
  if(s) s.textContent = `Mode: ${SETTINGS.mode} • Subjects: ${SETTINGS.subjectCount} • Questions: ${SETTINGS.questionCount} • Explanation: ${SETTINGS.showExplanation ? "ON" : "OFF"} • Notes: ${SETTINGS.notesView}`;
  const hm = document.getElementById("homeMode"); if(hm) hm.textContent = SETTINGS.mode.charAt(0).toUpperCase()+SETTINGS.mode.slice(1);
}
function renderSettings(){
  document.querySelectorAll("#modeBtns .opt-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === SETTINGS.mode));
  document.querySelectorAll("#subjectCountBtns .opt-btn").forEach(b => b.classList.toggle("active", Number(b.dataset.count) === SETTINGS.subjectCount));
  document.querySelectorAll("#questionCountBtns .opt-btn").forEach(b => b.classList.toggle("active", String(b.dataset.q) === String(SETTINGS.questionCount)));
  const et = document.getElementById("explainToggle"); if(et){ et.textContent = SETTINGS.showExplanation ? "ON" : "OFF"; et.classList.toggle("on", SETTINGS.showExplanation); }
  const nt = document.getElementById("notesViewToggle"); if(nt){ nt.textContent = SETTINGS.notesView === "page-wise" ? "Page-wise" : "Full Length"; nt.classList.toggle("on", SETTINGS.notesView === "page-wise"); }
  const snv = document.getElementById("studyNotesViewLabel"); if(snv) snv.textContent = SETTINGS.notesView === "page-wise" ? "Page-wise" : "Full Length";
  const snb = document.getElementById("studyNotesViewBtn"); if(snb){ snb.textContent = SETTINGS.notesView === "page-wise" ? "Page-wise" : "Full Length"; snb.classList.toggle("on", SETTINGS.notesView === "page-wise"); }
  updateSettingsSummary();
}
function setMode(m){ SETTINGS.mode = m; saveSettings(); renderSettings(); }
function setSubjectCount(n){ SETTINGS.subjectCount = n; selectedSubjects = selectedSubjects.slice(0, n); saveSettings(); renderSettings(); renderSubjects(); }
function setQuestionCount(n){ SETTINGS.questionCount = n; saveSettings(); renderSettings(); }
function toggleExplain(){ SETTINGS.showExplanation = !SETTINGS.showExplanation; saveSettings(); renderSettings(); }
function toggleExplainFromQuiz(){ toggleExplain(); const ql = document.getElementById("quizExplainLabel"); if(ql) ql.textContent = SETTINGS.showExplanation ? "ON" : "OFF"; const qt = document.getElementById("quizExplainToggle"); if(qt){ qt.textContent = SETTINGS.showExplanation ? "ON" : "OFF"; qt.classList.toggle("on", SETTINGS.showExplanation); } }
function toggleNotesView(){ SETTINGS.notesView = SETTINGS.notesView === "page-wise" ? "full" : "page-wise"; saveSettings(); renderSettings(); renderStudyNotes(); }
function resetToDefault(){ SETTINGS = { ...DEFAULT_SETTINGS }; selectedSubjects = []; saveSettings(); renderSettings(); renderSubjects(); alert("Restored to Default: Medium • 1 Subject • 10 Questions • Explanation ON • Page-wise"); }

// ===== STATE =====
let currentFlow = 'notes'; // notes or quiz
let currentDivision = null;
let selectedSubjects = []; // array of subject objects {id, name}
let currentTopic = null;
let quiz = [], qIndex = 0, score = 0, timerInt = null, timeLeft = 0, weakStats = {};
let userAnswers = {}; // qIndex -> selected option index, CHANGEABLE
let currentNotePage = 0;

function el(id){ return document.getElementById(id); }
function safeToggle(id, hide){ let e = el(id); if(e) e.classList.toggle('hidden', hide); }
function getDB(){ return (typeof DB !== 'undefined' ? DB : { divisions: [], subjects: [], topics: [], notes: [], questions: [] }); }

// ===== NAV =====
function goToDashboard(){ safeToggle('welcomePage', true); document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden')); el('dashboard').classList.remove('hidden'); updateStats(); if(typeof showBottomNav==='function') showBottomNav(true); if(typeof setNavActive==='function') setNavActive('home'); }
function backHome(){ document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden')); el('dashboard').classList.remove('hidden'); updateStats(); if(typeof showBottomNav==='function') showBottomNav(true); if(typeof setNavActive==='function') setNavActive('home'); }
function showSection(id){
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  safeToggle('welcomePage', true);
  let sec = el(id); if(sec) sec.classList.remove('hidden');
  if(id==='myNotesBox') renderMyNotes();
  if(id==='studyNotesBox') renderStudyNotes();
  if(id==='reviewBox') renderReview();
  if(id==='progressBox') syncProgressBox();
  if(id==='settingsBox') renderSettings();
}

// ===== DIVISIONS -> SUBJECTS -> TOPICS =====
function renderDivisions(flow){
  currentFlow = flow || 'notes';
  const db = getDB();
  const list = el('divisionsList'); if(!list) return;
  el('divisionsHint').textContent = flow === 'quiz' ? "Pick one division for Quiz." : "Pick one division for Notes.";
  list.innerHTML = '';
  (db.divisions || []).forEach(d=>{
    const b = document.createElement('button'); b.className='opt-btn'; b.textContent = d.name;
    b.onclick = ()=>{ currentDivision = d; selectedSubjects = []; renderSubjects(); showSection('subjectsBox'); };
    list.appendChild(b);
  });
  if(!db.divisions.length) list.innerHTML = '<p style="color:#888">No divisions yet. Admin will add.</p>';
}
function renderSubjects(){
  const db = getDB();
  const list = el('subjectsList'); if(!list) return;
  el('subjectsTitle').textContent = (currentDivision ? currentDivision.name : '') + ' - Subjects';
  const max = SETTINGS.subjectCount;
  el('maxSubjectsCount').textContent = max;
  el('selectedSubjectsCount').textContent = selectedSubjects.length;
  el('subjectsHint').textContent = max === 1 ? "Pick ONE subject. Picking a new one will replace the old one." : `Pick up to ${max} subjects.`;
  list.innerHTML = '';
  const subs = (db.subjects || []).filter(s => !currentDivision || s.division_id === currentDivision.id);
  subs.forEach(s=>{
    const isSel = selectedSubjects.some(x=>x.id===s.id);
    const b = document.createElement('button'); b.className='opt-btn'+(isSel?' active':''); b.textContent = s.name;
    b.onclick = ()=>{
      if(isSel){ selectedSubjects = selectedSubjects.filter(x=>x.id!==s.id); }
      else {
        if(max === 1) selectedSubjects = [s]; // SINGLE: replace old
        else { if(selectedSubjects.length >= max){ alert(`You can pick only ${max} subjects. Change it in Settings.`); return; } selectedSubjects.push(s); }
      }
      renderSubjects();
    };
    list.appendChild(b);
  });
  if(!subs.length) list.innerHTML = '<p style="color:#888">No subjects yet for this division.</p>';
}
function goToTopicsFromSubjects(){
  if(!selectedSubjects.length){ alert('Pick at least 1 subject'); return; }
  renderTopics(); showSection('topicsBox');
}
function renderTopics(){
  const db = getDB();
  const list = el('topicsList'); if(!list) return;
  el('topicsTitle').textContent = 'Topics';
  el('topicsPath').textContent = `${currentDivision ? currentDivision.name : ''} > ${selectedSubjects.map(s=>s.name).join(', ')}`;
  list.innerHTML = '';
  const subIds = selectedSubjects.map(s=>s.id);
  const topics = (db.topics || []).filter(t => subIds.includes(t.subject_id));
  topics.forEach(t=>{
    const b = document.createElement('button'); b.className='opt-btn';
    b.innerHTML = `<b>${t.title}</b><br><small>Tap to ${currentFlow==='quiz' ? 'take Quiz' : 'read Notes'}</small>`;
    b.onclick = ()=>{
      currentTopic = t;
      if(currentFlow==='quiz') startQuizForTopic();
      else { currentNotePage = 0; renderStudyNotes(); showSection('studyNotesBox'); }
    };
    list.appendChild(b);
  });
  if(!topics.length) list.innerHTML = '<p style="color:#888">No topics yet for this subject.</p>';
}

// ===== NOTES - PAGE-WISE / FULL =====
function renderStudyNotes(){
  const db = getDB();
  const list = el('studyNotesList'); if(!list) return;
  if(currentTopic) el('studyNotesPath').textContent = `${currentDivision ? currentDivision.name : ''} > ${selectedSubjects.map(s=>s.name).join(', ')} > ${currentTopic.title}`;
  const note = (db.notes || []).find(n => n.topic_id === (currentTopic ? currentTopic.id : -1));
  const pager = el('studyNotesPager');
  if(!note){ list.innerHTML = '<p style="color:#888">No study notes yet for this topic. Admin will add soon.</p>'; if(pager) pager.style.display='none'; return; }
  const pages = note.pages && note.pages.length ? note.pages : [note.full_text || note.text || ''];
  if(SETTINGS.notesView === 'full'){
    if(pager) pager.style.display='none';
    list.innerHTML = `<div class="note-item"><b>${note.title || currentTopic.title}</b><br>${pages.join('\n\n')}</div>`;
  } else {
    if(pager) pager.style.display='flex';
    if(currentNotePage >= pages.length) currentNotePage = pages.length-1;
    if(currentNotePage < 0) currentNotePage = 0;
    list.innerHTML = `<div class="note-item"><b>${note.title || currentTopic.title}</b><br>${pages[currentNotePage]}</div>`;
    el('notePageIndicator').textContent = `Page ${currentNotePage+1} of ${pages.length}`;
  }
}
function prevNotePage(){ currentNotePage--; renderStudyNotes(); }
function nextNotePage(){ const db=getDB(); const note=(db.notes||[]).find(n=>n.topic_id===currentTopic.id); const total = note && note.pages ? note.pages.length : 1; if(currentNotePage < total-1) currentNotePage++; renderStudyNotes(); }
function startQuizForCurrentTopic(){ currentFlow='quiz'; startQuizForTopic(); }

// ===== QUIZ - DIFFICULTY + QUESTION COUNT + CHANGEABLE ANSWER =====
function getQuizQuestions(topicId){
  const db = getDB();
  let list = (db.questions || []).filter(q => q.topic_id === topicId && q.difficulty === SETTINGS.mode);
  if(!list.length) list = (db.questions || []).filter(q => q.topic_id === topicId); // fallback if no questions for that mode
  list = [...list].sort(()=>Math.random()-0.5);
  if(SETTINGS.questionCount !== 'all') list = list.slice(0, SETTINGS.questionCount);
  return list;
}
function startQuizForTopic(){
  if(!currentTopic){ alert('Pick a Topic first'); return; }
  let pool = getQuizQuestions(currentTopic.id);
  if(!pool.length){ alert('No questions yet for this topic in '+SETTINGS.mode+' mode. Admin will add soon.'); return; }
  // Shuffle options inside each question, keep correct index
  quiz = pool.map(q=>{
    let opts = q.options.map((text, idx)=>({text, correct: idx===q.correct}));
    for(let i=opts.length-1;i>0;i--){ let j=Math.floor(Math.random()*(i+1)); let tmp=opts[i]; opts[i]=opts[j]; opts[j]=tmp; }
    return { q: q.question, o: opts.map(x=>x.text), a: opts.findIndex(x=>x.correct), ex: q.explanation, topic: currentTopic.title, img: q.img };
  });
  qIndex=0; score=0; weakStats={}; userAnswers={}; timeLeft = quiz.length*30;
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  safeToggle('welcomePage', true);
  el('quizBox').classList.remove('hidden');
  el('quizTitle').textContent = 'Quiz - ' + currentTopic.title;
  el('quizPath').textContent = `${currentDivision ? currentDivision.name : ''} > ${selectedSubjects.map(s=>s.name).join(', ')} > ${currentTopic.title}`;
  el('quizModeLabel').textContent = SETTINGS.mode.charAt(0).toUpperCase()+SETTINGS.mode.slice(1);
  el('quizCountLabel').textContent = quiz.length;
  el('quizSubjectLabel').textContent = selectedSubjects.length;
  el('quizExplainLabel').textContent = SETTINGS.showExplanation ? "ON" : "OFF";
  const qt = el('quizExplainToggle'); if(qt){ qt.textContent = SETTINGS.showExplanation ? "ON" : "OFF"; qt.classList.toggle("on", SETTINGS.showExplanation); }
  clearInterval(timerInt); timerInt=setInterval(updateTimer,1000); updateTimer(); loadQ();
}
function startQuiz(){ // For Try Again / Bottom Nav
  if(currentTopic) startQuizForTopic();
  else { showSection('divisionsBox'); renderDivisions('quiz'); }
}
function updateTimer(){
  let h=Math.floor(timeLeft/3600), m=Math.floor((timeLeft%3600)/60), s=timeLeft%60;
  let tt=el('timerText'); if(tt) tt.innerText='Time Left: '+h+':'+(m<10?'0':'')+m+':'+(s<10?'0':'')+s;
  if(timeLeft<=0){ clearInterval(timerInt); finishQuiz(); }
  timeLeft--;
}
function loadQ(){
  let cur = quiz[qIndex]; if(!cur) return;
  el('qCount').innerText = 'Question '+(qIndex+1)+' / '+quiz.length;
  el('question').innerText = cur.q;
  let qImg=el('qImage'); if(qImg){ if(cur.img){ qImg.src=cur.img; qImg.style.display='block'; } else { qImg.style.display='none'; } }
  safeToggle('explainBox', true);
  // Show Next button always (answer is changeable, not locked)
  el('nextBtn').classList.remove('hidden');
  el('nextBtn').textContent = qIndex===quiz.length-1 ? 'Finish ➡' : 'Next ➡';
  let box=el('options'); box.innerHTML='';
  cur.o.forEach((opt,i)=>{
    let b=document.createElement('button'); b.className='opt'; b.type='button'; b.innerText=opt;
    // CHANGEABLE: click again to change, no disabled
    if(userAnswers[qIndex]===i) b.style.background='#DBEAFE';
    b.onclick = ()=>{
      userAnswers[qIndex]=i; // overwrite old answer
      box.querySelectorAll('button').forEach(x=>x.style.background='');
      b.style.background='#DBEAFE';
      // Show explanation only if setting ON
      if(SETTINGS.showExplanation){
        el('explainText').innerText = cur.ex || 'No explanation for this question.';
        el('explainBox').classList.remove('hidden');
      } else {
        el('explainBox').classList.add('hidden');
      }
    };
    box.appendChild(b);
  });
  // If user already answered, show explanation again if ON
  if(userAnswers[qIndex]!==undefined && SETTINGS.showExplanation){
    el('explainText').innerText = cur.ex || 'No explanation for this question.';
    el('explainBox').classList.remove('hidden');
  }
}
function nextQ(){
  if(qIndex < quiz.length-1){ qIndex++; loadQ(); } else finishQuiz();
}
function finishQuiz(){
  clearInterval(timerInt);
  // Score from userAnswers (changeable answers count)
  score=0; weakStats={};
  quiz.forEach((cur,idx)=>{
    let topic=cur.topic||'General'; if(!weakStats[topic]) weakStats[topic]={total:0,correct:0}; weakStats[topic].total++;
    if(userAnswers[idx]===cur.a){ score++; weakStats[topic].correct++; }
  });
  safeToggle('quizBox', true);
  el('resultBox').classList.remove('hidden');
  el('scoreText').innerText='You scored '+score+' / '+quiz.length;
  el('scoreDetail').innerText = `${currentDivision ? currentDivision.name : ''} • ${selectedSubjects.map(s=>s.name).join(', ')} • ${currentTopic ? currentTopic.title : ''} • Mode: ${SETTINGS.mode}`;
  el('scoreMsg').innerText = score>=quiz.length*0.8 ? 'Excellent! Exam ready' : score>=quiz.length*0.5 ? 'Good! Keep pushing' : 'Keep studying';
  let weakList=[]; for(let t in weakStats){ let pct=weakStats[t].total>0?(weakStats[t].correct/weakStats[t].total*100):0; if(pct<100) weakList.push(t+' — You got '+Math.round(pct)+'% in this topic'); }
  let weakest=''; let low=101; for(let t in weakStats){ let pct=weakStats[t].total>0?(weakStats[t].correct/weakStats[t].total*100):0; if(pct<low){ low=pct; weakest=t; } }
  let weakBox=el('weakBox');
  if(score===quiz.length) weakBox.innerHTML='<b>Great!</b> No weak point found.';
  else if(weakList.length) weakBox.innerHTML='<b>Weak Points to Review:</b><br>• '+weakList.join('<br>• ')+'<br><br><span>Go to Study Notes and revise these topics.</span>';
  else weakBox.innerHTML='<b>Weak Points:</b><br>• '+score+'/'+quiz.length+'. Review all topics in Study Notes.';
  let best=parseInt(localStorage.getItem('bestScore')||'0'); if(score>best) localStorage.setItem('bestScore', score);
  localStorage.setItem('lastReview', 'Quiz — '+score+'/'+quiz.length+' on '+new Date().toLocaleDateString()+' | Weak: '+(weakest||'None')+' | Mode: '+SETTINGS.mode);
  localStorage.setItem('lastWeak', weakest||'None');
  localStorage.setItem('attempted', parseInt(localStorage.getItem('attempted')||'0')+quiz.length);
  updateStats();
}

// ===== MY NOTES / PROGRESS / REVIEW =====
function getMyNotes(){ try{ return JSON.parse(localStorage.getItem('prevailMyNotes')||'[]'); }catch(e){ return []; } }
function saveMyNote(){
  let topicEl=el('myNoteTopic'); let txtEl=el('myNoteText'); if(!topicEl||!txtEl) return;
  let topic=topicEl.value.trim(); let txt=txtEl.value.trim(); if(!txt){ alert('Write a note'); return; }
  let n=getMyNotes(); n.unshift({sub: selectedSubjects.map(s=>s.name).join(', ')||'General', topic, txt}); localStorage.setItem('prevailMyNotes', JSON.stringify(n)); txtEl.value=''; renderMyNotes(); updateStats();
}
function renderMyNotes(){ let list=el('myNotesList'); if(!list) return; let n=getMyNotes(); list.innerHTML = !n.length ? '<p style="color:#888">No notes yet.</p>' : n.map(x=>'<div class="note-item"><b>'+x.sub+' • '+x.topic+'</b><br>'+x.txt+'</div>').join(''); }
function renderReview(){ let rt=el('reviewText'); if(rt) rt.innerText=localStorage.getItem('lastReview')||'No quiz yet.'; let wr=el('weakReview'); if(wr) wr.innerHTML='<div class="note-item"><b>Weak Point:</b> '+(localStorage.getItem('lastWeak')||'None')+'</div>'; }
function syncProgressBox(){
  let bs=el('bestScore2'); if(bs) bs.innerText=localStorage.getItem('bestScore')||'0';
  let nc=el('notesCount2'); if(nc) nc.innerText=getMyNotes().length;
  let sv=el('streakVal2'); if(sv) sv.innerText=localStorage.getItem('streak')||'1';
  let attempted=parseInt(localStorage.getItem('attempted')||'0'); let pct=Math.min(100,Math.round(attempted/180*100));
  let pf=el('progressFill2'); if(pf) pf.style.width=pct+'%'; let pt=el('progressText2'); if(pt) pt.innerText=pct+'% covered';
}
function showStreak(){ alert('Your streak: '+(localStorage.getItem('streak')||'1')+' days! Come back daily to keep it.'); }
function updateStats(){
  let bs=el('bestScore'); if(bs) bs.innerText=localStorage.getItem('bestScore')||'0';
  let nc=el('notesCount'); if(nc) nc.innerText=getMyNotes().length;
  let attempted=parseInt(localStorage.getItem('attempted')||'0'); let pct=Math.min(100,Math.round(attempted/180*100));
  let pf=el('progressFill'); if(pf) pf.style.width=pct+'%'; let pt=el('progressText'); if(pt) pt.innerText=pct+'% covered';
  let sv=el('streakVal'); if(sv) sv.innerText=localStorage.getItem('streak')||'1';
  syncProgressBox(); updateSettingsSummary();
}
function setAdminDifficulty(d, el){ document.getElementById("adminDifficulty").value=d; el.parentElement.querySelectorAll(".opt-btn").forEach(b=>b.classList.remove("active")); el.classList.add("active"); }
function setAdminCorrect(v, el){ document.getElementById("adminCorrect").value=v; el.parentElement.querySelectorAll(".opt-btn").forEach(b=>b.classList.remove("active")); el.classList.add("active"); }

// INIT
function initApp(){ try{ renderSettings(); updateStats(); }catch(e){ console.log('init error', e); } }
if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded', initApp); } else { initApp(); }
