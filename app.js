// app.js - FULL - STUDENT ONLY 
// Flow: Home -> Start Exams -> Exam -> Division -> Subject -> Difficulty -> Timer -> Proceed -> Exam
// + Notes, Progress, Review, Career hooks

// ===== SETTINGS =====
const DEFAULT_SETTINGS = {
  examType: "WAEC",
  jambMode: "full",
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
  if(s) s.textContent = `Exam: ${SETTINGS.examType} • Mode: ${SETTINGS.mode} • Subjects: ${SETTINGS.subjectCount} • Questions: ${SETTINGS.questionCount} • Explanation: ${SETTINGS.showExplanation ? "ON" : "OFF"} • Notes: ${SETTINGS.notesView}`;
  const hm = document.getElementById("homeMode"); if(hm) hm.textContent = SETTINGS.mode.charAt(0).toUpperCase()+SETTINGS.mode.slice(1);
  const he = document.getElementById("homeExamLabel"); if(he) he.textContent = SETTINGS.examType;
}
function renderSettings(){
  document.querySelectorAll("#examTypeBtns .opt-btn").forEach(b => b.classList.toggle("active", b.dataset.exam === SETTINGS.examType));
  document.querySelectorAll("#homeExamBtns .opt-btn").forEach(b => b.classList.toggle("active", b.dataset.exam === SETTINGS.examType));
  const jm = document.getElementById("jambModeBoxSettings"); if(jm) jm.classList.toggle("hidden", SETTINGS.examType !== "JAMB");
  document.querySelectorAll("#modeBtns .opt-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === SETTINGS.mode));
  document.querySelectorAll("#subjectCountBtns .opt-btn").forEach(b => b.classList.toggle("active", Number(b.dataset.count) === SETTINGS.subjectCount));
  document.querySelectorAll("#questionCountBtns .opt-btn").forEach(b => b.classList.toggle("active", String(b.dataset.q) === String(SETTINGS.questionCount)));
  const et = document.getElementById("explainToggle"); if(et){ et.textContent = SETTINGS.showExplanation ? "ON" : "OFF"; et.classList.toggle("on", SETTINGS.showExplanation); }
  const nt = document.getElementById("notesViewToggle"); if(nt){ nt.textContent = SETTINGS.notesView === "page-wise" ? "Page-wise" : "Full Length"; nt.classList.toggle("on", SETTINGS.notesView === "page-wise"); }
  const snv = document.getElementById("studyNotesViewLabel"); if(snv) snv.textContent = SETTINGS.notesView === "page-wise" ? "Page-wise" : "Full Length";
  const snb = document.getElementById("studyNotesViewBtn"); if(snb){ snb.textContent = SETTINGS.notesView === "page-wise" ? "Page-wise" : "Full Length"; snb.classList.toggle("on", SETTINGS.notesView === "page-wise"); }
  updateSettingsSummary();
}
function setExamType(exam){ SETTINGS.examType = exam; saveSettings(); renderSettings(); }
function setMode(m){ SETTINGS.mode = m; saveSettings(); renderSettings(); }
function setSubjectCount(n){ SETTINGS.subjectCount = n; flow.subjects = flow.subjects.slice(0,n); selectedSubjects = selectedSubjects.slice(0,n); saveSettings(); renderSettings(); renderSubjects(); }
function setQuestionCount(n){ SETTINGS.questionCount = n; saveSettings(); renderSettings(); }
function toggleExplain(){ SETTINGS.showExplanation = !SETTINGS.showExplanation; saveSettings(); renderSettings(); }
function toggleExplainFromQuiz(){ toggleExplain(); const ql=document.getElementById("quizExplainLabel"); if(ql) ql.textContent = SETTINGS.showExplanation ? "ON" : "OFF"; const qt=document.getElementById("quizExplainToggle"); if(qt){ qt.textContent = SETTINGS.showExplanation ? "ON" : "OFF"; qt.classList.toggle("on", SETTINGS.showExplanation); } }
function toggleNotesView(){ SETTINGS.notesView = SETTINGS.notesView === "page-wise" ? "full" : "page-wise"; saveSettings(); renderSettings(); renderStudyNotes(); }
function resetToDefault(){ SETTINGS = { ...DEFAULT_SETTINGS }; flow = { exam:"WAEC", division:null, subjects:[], difficulty:"medium", timerMinutes:30, jambMode:"full" }; selectedSubjects=[]; jambSelected=["English"]; saveSettings(); renderSettings(); alert("Restored to Default: WAEC • Medium • 1 Subject • 10 Questions • Explanation ON • Page-wise"); }

// ===== STATE =====
let currentFlow = 'notes';
let currentDivision = null;
let selectedSubjects = [];
let currentTopic = null;
let quiz = [], qIndex = 0, score = 0, timerInt = null, timeLeft = 0, weakStats = {};
let userAnswers = {};
let currentNotePage = 0;
let jambMode = SETTINGS.jambMode || 'full';
let jambSelected = ['English'];
let flow = { exam: SETTINGS.examType || "WAEC", division: null, subjects: [], difficulty: SETTINGS.mode || "medium", timerMinutes: 30, jambMode: SETTINGS.jambMode || "full" };

function el(id){ return document.getElementById(id); }
function safeToggle(id, hide){ let e=el(id); if(e) e.classList.toggle('hidden', hide); }
function getDB(){ return (typeof DB !== 'undefined' ? DB : { divisions:[], subjects:[], topics:[], notes:[], questions:[] }); }

// ===== NAV =====
function goToDashboard(){ safeToggle('welcomePage', true); document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden')); el('dashboard').classList.remove('hidden'); updateStats(); if(typeof showBottomNav==='function') showBottomNav(true); if(typeof setNavActive==='function') setNavActive('home'); }
function backHome(){ document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden')); el('dashboard').classList.remove('hidden'); updateStats(); if(typeof showBottomNav==='function') showBottomNav(true); if(typeof setNavActive==='function') setNavActive('home'); }
function showSection(id){
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  safeToggle('welcomePage', true);
  let sec=el(id); if(sec) sec.classList.remove('hidden');
  if(id==='myNotesBox') renderMyNotes();
  if(id==='studyNotesBox') renderStudyNotes();
  if(id==='reviewBox') renderReview();
  if(id==='progressBox') syncProgressBox();
  if(id==='settingsBox') renderSettings();
  if(id==='jambBox') renderJambPage();
}

// ===== START EXAMS FLOW - 5 STEPS =====
function selectExamFlow(exam){
  flow.exam = exam; SETTINGS.examType = exam; saveSettings();
  const lbl = el('flowExamLabel'); if(lbl) lbl.textContent = "Exam: " + exam;
  if(exam === 'JAMB'){ renderJambPage(); showSection('jambBox'); return; }
  const list = el('flowDivisionsList'); if(!list) return;
  list.innerHTML = '';
  getDB().divisions.forEach(d=>{
    const b=document.createElement('button'); b.className='opt-btn'; b.textContent=d.name;
    b.onclick=()=>selectDivisionFlow(d);
    list.appendChild(b);
  });
  showSection('selectDivisionFlowBox');
}
function selectDivisionFlow(div){
  flow.division = div; currentDivision = div;
  const lbl = el('flowDivisionLabel'); if(lbl) lbl.textContent = `${flow.exam} > ${div.name}`;
  flow.subjects = [];
  renderFlowSubjects();
  showSection('selectSubjectFlowBox');
}
function renderFlowSubjects(){
  const list = el('flowSubjectsList'); if(!list) return; list.innerHTML='';
  const subs = getDB().subjects.filter(s=>!flow.division || s.division_id===flow.division.id);
  subs.forEach(s=>{
    const isSel = flow.subjects.some(x=>x.id===s.id);
    const b=document.createElement('button'); b.className='opt-btn'+(isSel?' active':''); b.textContent=s.name;
    b.onclick=()=>{
      if(isSel) flow.subjects = flow.subjects.filter(x=>x.id!==s.id);
      else {
        if(SETTINGS.subjectCount===1) flow.subjects=[s];
        else { if(flow.subjects.length>=SETTINGS.subjectCount){ alert(`Max ${SETTINGS.subjectCount} subjects. Change it in Settings.`); return; } flow.subjects.push(s); }
      }
      renderFlowSubjects();
    };
    list.appendChild(b);
  });
  const cnt = el('flowSelectedCount'); if(cnt) cnt.textContent = flow.subjects.length;
  if(!subs.length) list.innerHTML='<p style="color:#888">No subjects yet for this division.</p>';
}
function goToDifficultyFlow(){
  if(!flow.subjects.length){ alert("Pick at least 1 subject"); return; }
  const lbl = el('flowSubjectLabel'); if(lbl) lbl.textContent = `${flow.exam} > ${flow.division ? flow.division.name : ''} > ${flow.subjects.map(s=>s.name).join(', ')}`;
  showSection('selectDifficultyBox');
}
function selectDifficultyFlow(diff){
  flow.difficulty = diff; SETTINGS.mode = diff; saveSettings();
  document.querySelectorAll("#selectDifficultyBox .opt-btn").forEach(b=>b.classList.toggle("active", b.dataset.diff===diff));
}
function goToTimerFlow(){
  const s = el('flowSummary'); if(s) s.textContent = `${flow.exam} > ${flow.division ? flow.division.name : ''} > ${flow.subjects.map(s=>s.name).join(', ')} • ${flow.difficulty}`;
  updateFlowSummary();
  showSection('selectTimerBox');
}
function selectTimerFlow(mins){
  flow.timerMinutes = mins;
  document.querySelectorAll("#selectTimerBox .chip-row .opt-btn").forEach(b=>b.classList.toggle("active", Number(b.dataset.timer)===mins));
  const ci = el('customTimerInput'); if(ci) ci.value = mins;
  updateFlowSummary();
}
function updateFlowSummary(){
  const t = flow.timerMinutes===0 ? "No Timer" : flow.timerMinutes + " mins";
  const f = el('flowFinalSummary'); if(f) f.textContent = `${flow.exam} • ${flow.division ? flow.division.name : ''} • ${flow.subjects.map(s=>s.name).join(', ')} • ${flow.difficulty} • ${t}`;
}
function proceedToExams(){
  currentDivision = flow.division;
  selectedSubjects = [...flow.subjects];
  SETTINGS.mode = flow.difficulty; SETTINGS.examType = flow.exam; saveSettings();
  // Go to Topics to pick topic, then quiz starts
  renderTopics(); showSection('topicsBox');
}
function handleTakeQuiz(){ showSection('selectExamBox'); }

// ===== JAMB =====
function setJambMode(m){
  jambMode = m; SETTINGS.jambMode = m; flow.jambMode = m; saveSettings();
  document.querySelectorAll("#jambBox .opt-btn").forEach(b=>b.classList.toggle("active", b.dataset.jamb===m));
  const tb = el('jambTimeBox'); if(tb) tb.classList.toggle("hidden", m!=='flex');
  if(m==='full') jambSelected = ['English'];
  renderJambPage();
}
function renderJambPage(){
  const jel = el('jambSubjects'); if(!jel) return; jel.innerHTML='';
  const allSubs = (typeof subjects !== 'undefined' ? subjects : getDB().subjects.map(s=>s.name));
  allSubs.forEach(s=>{
    const b=document.createElement('button'); b.className='opt-btn'+(jambSelected.includes(s)?' active':''); b.textContent=s + (s==='English' ? ' (Locked)' : '');
    b.onclick=()=>{
      if(s==='English') return;
      if(jambSelected.includes(s)) jambSelected = jambSelected.filter(x=>x!==s);
      else jambSelected.push(s);
      renderJambPage();
    };
    jel.appendChild(b);
  });
  const hint = el('jambSubjectsHint'); if(hint) hint.textContent = `Selected: ${jambSelected.join(', ')}`;
}
function goToJambDifficulty(){
  if(jambSelected.length < 1){ alert("Pick at least English"); return; }
  if((jambMode==='full' || jambMode==='flex') && jambSelected.length < 4){ alert("For Full JAMB pick English + 3 others = 4 subjects"); return; }
  if(jambMode==='custom' && (jambSelected.length < 2 || jambSelected.length > 4)){ alert("Pick 2 to 4 subjects for Custom"); return; }
  // Map jamb subjects to DB subjects
  flow.exam = 'JAMB'; flow.subjects = getDB().subjects.filter(s=>jambSelected.includes(s.name));
  selectedSubjects = [...flow.subjects];
  const lbl = el('flowSubjectLabel'); if(lbl) lbl.textContent = `JAMB > ${jambSelected.join(', ')} • Mode: ${jambMode}`;
  showSection('selectDifficultyBox');
}
function startJambQuiz(){ goToJambDifficulty(); }
function renderJambSubjects(){ renderJambPage(); }

// ===== DIVISIONS / SUBJECTS / TOPICS FOR NOTES =====
function renderDivisions(flowType){
  currentFlow = flowType || 'notes';
  const db = getDB(); const list = el('divisionsList'); if(!list) return;
  const h = el('divisionsHint'); if(h) h.textContent = flowType==='quiz' ? "Pick one division for Quiz." : "Pick one division for Notes.";
  list.innerHTML='';
  (db.divisions||[]).forEach(d=>{
    const b=document.createElement('button'); b.className='opt-btn'; b.textContent=d.name;
    b.onclick=()=>{ currentDivision=d; selectedSubjects=[]; renderSubjects(); showSection('subjectsBox'); };
    list.appendChild(b);
  });
  if(!db.divisions.length) list.innerHTML='<p style="color:#888">No divisions yet.</p>';
}
function renderSubjects(){
  const db=getDB(); const list=el('subjectsList'); if(!list) return;
  el('subjectsTitle').textContent = (currentDivision ? currentDivision.name : '') + ' - Subjects';
  el('maxSubjectsCount').textContent = SETTINGS.subjectCount;
  el('selectedSubjectsCount').textContent = selectedSubjects.length;
  el('subjectsHint').textContent = SETTINGS.subjectCount===1 ? "Pick ONE subject. Picking a new one will replace the old one." : `Pick up to ${SETTINGS.subjectCount} subjects.`;
  list.innerHTML='';
  const subs=(db.subjects||[]).filter(s=>!currentDivision || s.division_id===currentDivision.id);
  subs.forEach(s=>{
    const isSel=selectedSubjects.some(x=>x.id===s.id);
    const b=document.createElement('button'); b.className='opt-btn'+(isSel?' active':''); b.textContent=s.name;
    b.onclick=()=>{
      if(isSel) selectedSubjects=selectedSubjects.filter(x=>x.id!==s.id);
      else { if(SETTINGS.subjectCount===1) selectedSubjects=[s]; else { if(selectedSubjects.length>=SETTINGS.subjectCount){ alert(`Max ${SETTINGS.subjectCount}`); return; } selectedSubjects.push(s); } }
      renderSubjects();
    };
    list.appendChild(b);
  });
  if(!subs.length) list.innerHTML='<p style="color:#888">No subjects yet.</p>';
}
function goToTopicsFromSubjects(){ if(!selectedSubjects.length){ alert('Pick at least 1 subject'); return; } renderTopics(); showSection('topicsBox'); }
function renderTopics(){
  const db=getDB(); const list=el('topicsList'); if(!list) return;
  el('topicsTitle').textContent='Topics';
  el('topicsPath').textContent=`${currentDivision ? currentDivision.name : ''} > ${selectedSubjects.map(s=>s.name).join(', ')} • ${SETTINGS.examType} • ${SETTINGS.mode}`;
  list.innerHTML='';
  const subIds=selectedSubjects.map(s=>s.id);
  const topics=(db.topics||[]).filter(t=>subIds.includes(t.subject_id));
  topics.forEach(t=>{
    const b=document.createElement('button'); b.className='opt-btn'; b.innerHTML=`<b>${t.title}</b><br><small>Tap to ${currentFlow==='quiz' ? 'take Quiz' : 'read Notes / take Quiz'}</small>`;
    b.onclick=()=>{
      currentTopic=t;
      if(currentFlow==='quiz') startQuizForTopic();
      else { currentNotePage=0; renderStudyNotes(); showSection('studyNotesBox'); }
    };
    list.appendChild(b);
  });
  if(!topics.length){
    list.innerHTML='<p style="color:#888">No topics yet. For JAMB / WAEC, we will use all questions for selected subjects.</p><button class="btn btn-navy" onclick="startQuizForAllSelected()">▶ Start Exam for Selected Subjects</button>';
  }
}
function startQuizForAllSelected(){
  // When no topics, use all questions for selected subjects filtered by difficulty
  const db=getDB();
  let pool=[];
  selectedSubjects.forEach(s=>{
    const tids=(db.topics||[]).filter(t=>t.subject_id===s.id).map(t=>t.id);
    let qs=(db.questions||[]).filter(q=>tids.includes(q.topic_id) || q.subject===s.name);
    pool.push(...qs);
  });
  // Fallback: if still empty, use defaultQ
  if(!pool.length && typeof defaultQ !== 'undefined'){
    selectedSubjects.forEach(s=>{
      (defaultQ[s.name]||[]).forEach(q=>pool.push({ question:q.q, options:q.o, correct:q.a, explanation:q.ex, topic:q.topic, subject:s.name, difficulty: SETTINGS.mode }));
    });
  }
  if(!pool.length){ alert('No questions yet for this subject.'); return; }
  startQuizWithPool(pool, selectedSubjects.map(s=>s.name).join(', '));
}

// ===== NOTES =====
function renderStudyNotes(){
  const db=getDB(); const list=el('studyNotesList'); if(!list) return;
  if(currentTopic) el('studyNotesPath').textContent=`${currentDivision ? currentDivision.name : ''} > ${selectedSubjects.map(s=>s.name).join(', ')} > ${currentTopic.title}`;
  const note=(db.notes||[]).find(n=>n.topic_id===(currentTopic ? currentTopic.id : -1));
  const pager=el('studyNotesPager');
  if(!note){ list.innerHTML='<p style="color:#888">No study notes yet for this topic.</p>'; if(pager) pager.style.display='none'; return; }
  const pages=note.pages && note.pages.length ? note.pages : [note.full_text || note.text || ''];
  if(SETTINGS.notesView==='full'){
    if(pager) pager.style.display='none';
    list.innerHTML=`<div class="note-item"><b>${note.title || currentTopic.title}</b><br>${pages.join('\n\n')}</div>`;
  } else {
    if(pager) pager.style.display='flex';
    if(currentNotePage>=pages.length) currentNotePage=pages.length-1;
    if(currentNotePage<0) currentNotePage=0;
    list.innerHTML=`<div class="note-item"><b>${note.title || currentTopic.title}</b><br>${pages[currentNotePage]}</div>`;
    el('notePageIndicator').textContent=`Page ${currentNotePage+1} of ${pages.length}`;
  }
}
function prevNotePage(){ currentNotePage--; renderStudyNotes(); }
function nextNotePage(){ const db=getDB(); const note=(db.notes||[]).find(n=>n.topic_id===currentTopic.id); const total=note && note.pages ? note.pages.length : 1; if(currentNotePage < total-1) currentNotePage++; renderStudyNotes(); }
function startQuizForCurrentTopic(){ currentFlow='quiz'; startQuizForTopic(); }

// ===== QUIZ =====
function getQuizQuestions(topicId){
  const db=getDB();
  let list=(db.questions||[]).filter(q=>q.topic_id===topicId && q.difficulty===SETTINGS.mode);
  if(!list.length) list=(db.questions||[]).filter(q=>q.topic_id===topicId);
  list=[...list].sort(()=>Math.random()-0.5);
  if(SETTINGS.questionCount!=='all') list=list.slice(0, SETTINGS.questionCount);
  return list;
}
function startQuizForTopic(){
  if(!currentTopic){ alert('Pick a Topic first'); return; }
  let pool=getQuizQuestions(currentTopic.id);
  if(!pool.length){ alert('No questions yet for this topic in '+SETTINGS.mode+' mode.'); return; }
  startQuizWithPool(pool, currentTopic.title);
}
function startQuizWithPool(pool, label){
  // Handle JAMB Full / Flex special
  let totalTime = flow.timerMinutes ? flow.timerMinutes*60 : 1800;
  let finalPool = pool;
  if(SETTINGS.examType==='JAMB' && (jambMode==='full' || jambMode==='flex')){
    // Build 180: English 60 + 3 others 40 each if possible
    let bySub={};
    pool.forEach(q=>{ const k=q.subject || label; if(!bySub[k]) bySub[k]=[]; bySub[k].push(q); });
    let built=[];
    if(bySub['English']) built.push(...[...bySub['English']].sort(()=>Math.random()-0.5).slice(0,60));
    Object.keys(bySub).filter(k=>k!=='English').forEach(k=>{ built.push(...[...bySub[k]].sort(()=>Math.random()-0.5).slice(0,40)); });
    if(built.length>0) finalPool=built;
    totalTime = jambMode==='full' ? 7200 : (flow.timerMinutes ? flow.timerMinutes*60 : 7200);
    if(jambMode==='flex'){
      const jt = el('jambTime'); const v = jt ? parseInt(jt.value||120) : 120;
      totalTime = v*60;
    }
  } else {
    if(flow.timerMinutes===0) totalTime = 0; // No timer
    else totalTime = flow.timerMinutes*60;
  }
  quiz = finalPool.map(q=>{
    let opts = q.options.map((text, idx)=>({text, correct: idx===q.correct}));
    for(let i=opts.length-1;i>0;i--){ let j=Math.floor(Math.random()*(i+1)); let tmp=opts[i]; opts[i]=opts[j]; opts[j]=tmp; }
    return { q: q.question, o: opts.map(x=>x.text), a: opts.findIndex(x=>x.correct), ex: q.explanation, topic: q.topic || label, img: q.img, subject: q.subject };
  });
  // Apply questionCount for non-JAMB Full
  if(!(SETTINGS.examType==='JAMB' && (jambMode==='full' || jambMode==='flex'))){
    if(SETTINGS.questionCount!=='all') quiz = quiz.slice(0, SETTINGS.questionCount);
  }
  qIndex=0; score=0; weakStats={}; userAnswers={}; timeLeft=totalTime;
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  safeToggle('welcomePage', true);
  el('quizBox').classList.remove('hidden');
  el('quizTitle').textContent = (SETTINGS.examType || 'WAEC') + ' Exam - ' + label;
  el('quizPath').textContent = `${currentDivision ? currentDivision.name : ''} > ${selectedSubjects.map(s=>s.name).join(', ')} > ${label}`;
  el('quizExamLabel').textContent = SETTINGS.examType;
  el('quizModeLabel').textContent = SETTINGS.mode.charAt(0).toUpperCase()+SETTINGS.mode.slice(1);
  el('quizCountLabel').textContent = quiz.length;
  el('quizSubjectLabel').textContent = selectedSubjects.length || jambSelected.length;
  el('quizExplainLabel').textContent = SETTINGS.showExplanation ? "ON" : "OFF";
  const qt=el('quizExplainToggle'); if(qt){ qt.textContent = SETTINGS.showExplanation ? "ON" : "OFF"; qt.classList.toggle("on", SETTINGS.showExplanation); }
  clearInterval(timerInt);
  if(totalTime>0){ timerInt=setInterval(updateTimer,1000); updateTimer(); }
  else { const tt=el('timerText'); if(tt) tt.innerText='No Timer'; }
  loadQ();
}
function startQuiz(){
  if(currentTopic) startQuizForTopic();
  else if(selectedSubjects.length) startQuizForAllSelected();
  else showSection('selectExamBox');
}
function updateTimer(){
  if(timeLeft<=0){ clearInterval(timerInt); finishQuiz(); return; }
  let h=Math.floor(timeLeft/3600), m=Math.floor((timeLeft%3600)/60), s=timeLeft%60;
  let tt=el('timerText'); if(tt) tt.innerText='Time Left: '+h+':'+(m<10?'0':'')+m+':'+(s<10?'0':'')+s;
  timeLeft--;
}
function loadQ(){
  let cur=quiz[qIndex]; if(!cur) return;
  el('qCount').innerText='Question '+(qIndex+1)+' / '+quiz.length;
  el('question').innerText=cur.q;
  let qImg=el('qImage'); if(qImg){ if(cur.img){ qImg.src=cur.img; qImg.style.display='block'; } else { qImg.style.display='none'; } }
  safeToggle('explainBox', true);
  el('nextBtn').classList.remove('hidden');
  el('nextBtn').textContent = qIndex===quiz.length-1 ? 'Finish ➡' : 'Next ➡';
  let box=el('options'); box.innerHTML='';
  cur.o.forEach((opt,i)=>{
    let b=document.createElement('button'); b.className='opt'; b.type='button'; b.innerText=opt;
    if(userAnswers[qIndex]===i) b.style.background='#DBEAFE';
    b.onclick=()=>{
      userAnswers[qIndex]=i;
      box.querySelectorAll('button').forEach(x=>x.style.background='');
      b.style.background='#DBEAFE';
      if(SETTINGS.showExplanation){
        el('explainText').innerText = cur.ex || 'No explanation for this question.';
        el('explainBox').classList.remove('hidden');
      } else { el('explainBox').classList.add('hidden'); }
    };
    box.appendChild(b);
  });
  if(userAnswers[qIndex]!==undefined && SETTINGS.showExplanation){
    el('explainText').innerText = cur.ex || 'No explanation for this question.';
    el('explainBox').classList.remove('hidden');
  }
}
function nextQ(){ if(qIndex < quiz.length-1){ qIndex++; loadQ(); } else finishQuiz(); }
function finishQuiz(){
  clearInterval(timerInt);
  score=0; weakStats={};
  quiz.forEach((cur,idx)=>{
    let topic=cur.topic||'General'; if(!weakStats[topic]) weakStats[topic]={total:0,correct:0}; weakStats[topic].total++;
    if(userAnswers[idx]===cur.a){ score++; weakStats[topic].correct++; }
  });
  safeToggle('quizBox', true);
  el('resultBox').classList.remove('hidden');
  el('scoreText').innerText='You scored '+score+' / '+quiz.length;
  el('scoreDetail').innerText=`${SETTINGS.examType} • ${selectedSubjects.map(s=>s.name).join(', ')} • ${currentTopic ? currentTopic.title : ''} • Mode: ${SETTINGS.mode}`;
  el('scoreMsg').innerText = score>=quiz.length*0.8 ? 'Excellent! Exam ready' : score>=quiz.length*0.5 ? 'Good! Keep pushing' : 'Keep studying';
  let weakList=[]; for(let t in weakStats){ let pct=weakStats[t].total>0?(weakStats[t].correct/weakStats[t].total*100):0; if(pct<100) weakList.push(t+' — You got '+Math.round(pct)+'% in this topic'); }
  let weakest=''; let low=101; for(let t in weakStats){ let pct=weakStats[t].total>0?(weakStats[t].correct/weakStats[t].total*100):0; if(pct<low){ low=pct; weakest=t; } }
  let weakBox=el('weakBox');
  if(score===quiz.length) weakBox.innerHTML='<b>Great!</b> No weak point found.';
  else if(weakList.length) weakBox.innerHTML='<b>Weak Points to Review:</b><br>• '+weakList.join('<br>• ')+'<br><br><span>Go to Study Notes and revise these topics.</span>';
  else weakBox.innerHTML='<b>Weak Points:</b><br>• '+score+'/'+quiz.length+'. Review all topics in Study Notes.';
  let best=parseInt(localStorage.getItem('bestScore')||'0'); if(score>best) localStorage.setItem('bestScore', score);
  localStorage.setItem('lastReview', 'Exam — '+score+'/'+quiz.length+' on '+new Date().toLocaleDateString()+' | Weak: '+(weakest||'None')+' | Mode: '+SETTINGS.mode+' | Exam: '+SETTINGS.examType);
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
function initApp(){ try{ renderSettings(); updateStats(); }catch(e){ console.log('init error', e); } }
if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded', initApp); } else { initApp(); }
