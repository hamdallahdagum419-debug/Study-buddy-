// app.js - STUDENT LOGIC ONLY
// Welcome, Dashboard, Quiz, JAMB Modes, Notes, Progress, Weak Points

let currentExam = 'WAEC';
let selectedSubjects = ['Biology'];
let jambMode = 'full';
let jambSelected = ['English'];
let quiz = [], qIndex = 0, score = 0, timerInt = null, timeLeft = 0, weakStats = {};
let questionAnswered = false;

function pickExam(e, b){
  currentExam = e;
  document.querySelectorAll('.exam-btn').forEach(x=>x.classList.remove('active'));
  if(b) b.classList.add('active');
  document.getElementById('waecNecоArea').classList.toggle('hidden', e==='JAMB');
  document.getElementById('jambArea').classList.toggle('hidden', e!=='JAMB');
}

function renderSubjects(){
  let el = document.getElementById('subjectList');
  el.innerHTML = '';
  subjects.forEach(s=>{
    let b = document.createElement('button');
    b.className = 'sub-btn' + (selectedSubjects.includes(s) ? ' active' : '');
    b.innerText = s;
    b.onclick = ()=>{
      if(selectedSubjects.includes(s)) selectedSubjects = selectedSubjects.filter(x=>x!==s);
      else selectedSubjects.push(s);
      renderSubjects();
    };
    el.appendChild(b);
  });
  let jel = document.getElementById('jambSubjects');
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

function setJambMode(m){
  jambMode = m;
  document.querySelectorAll('#jambArea .cat-btn').forEach(x=>x.classList.remove('active'));
  if(event.target) event.target.classList.add('active');
  document.getElementById('jambTimeBox').classList.toggle('hidden', m!=='flex');
  if(m==='full') jambSelected = ['English'];
  renderSubjects();
}

function goToDashboard(){
  document.getElementById('welcomePage').classList.add('hidden');
  document.getElementById('dashboard').classList.remove('hidden');
  updateStats();
  checkAdmin();
}

function backHome(){
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  document.getElementById('dashboard').classList.remove('hidden');
  updateStats();
}

function showSection(id){
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  document.getElementById('welcomePage').classList.add('hidden');
  document.getElementById(id).classList.remove('hidden');
  if(id==='myNotesBox') renderMyNotes();
  if(id==='studyNotesBox') renderStudyNotes();
  if(id==='reviewBox') renderReview();
}

function startQuiz(){
  let pool = [], totalTime = 0;
  let allQ = getQ();

  if(currentExam==='JAMB'){
    if(jambMode==='full' || jambMode==='flex'){
      if(jambSelected.length < 4){ alert('For Full JAMB pick English + 3 others = 4 subjects'); return; }
      let eng = [...allQ['English']].sort(()=>Math.random()-0.5).slice(0,60);
      pool.push(...eng);
      jambSelected.filter(s=>s!=='English').forEach(s=>{
        pool.push(...[...(allQ[s]||[])].sort(()=>Math.random()-0.5).slice(0,40));
      });
      totalTime = jambMode==='full' ? 7200 : parseInt(document.getElementById('jambTime').value||120)*60;
    } else if(jambMode==='custom'){
      if(jambSelected.length < 2 || jambSelected.length > 4){ alert('Pick 2 to 4 subjects'); return; }
      jambSelected.forEach(s=>{
        pool.push(...[...(allQ[s]||[])].sort(()=>Math.random()-0.5).slice(0,10));
      });
      totalTime = 1800;
    } else {
      // single
      pool = [...(allQ[jambSelected[0]]||[])];
      totalTime = 900;
    }
  } else {
    if(!selectedSubjects.length){ alert('Pick at least 1 subject'); return; }
    selectedSubjects.forEach(s=>{ pool.push(...(allQ[s]||[])); });
    totalTime = pool.length * 30;
  }

  if(!pool.length){ alert('No questions yet for this subject. Admin will add soon.'); return; }
  quiz = pool.sort(()=>Math.random()-0.5);
  qIndex = 0; score = 0; weakStats = {}; timeLeft = totalTime;

  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
  document.getElementById('welcomePage').classList.add('hidden');
  document.getElementById('quizBox').classList.remove('hidden');
  document.getElementById('quizTitle').innerText = currentExam + ' Quiz';
  clearInterval(timerInt);
  timerInt = setInterval(updateTimer, 1000);
  updateTimer();
  loadQ();
}

function updateTimer(){
  let h = Math.floor(timeLeft/3600), m = Math.floor((timeLeft%3600)/60), s = timeLeft%60;
  document.getElementById('timerText').innerText = 'Time Left: ' + h + ':' + (m<10?'0':'')+m + ':' + (s<10?'0':'')+s;
  if(timeLeft <= 0){ clearInterval(timerInt); finishQuiz(); }
  timeLeft--;
}

function loadQ(){
  let cur = quiz[qIndex];
  questionAnswered = false;
  document.getElementById('qCount').innerText = 'Question ' + (qIndex+1) + ' / ' + quiz.length + ' | Score: ' + score;
  document.getElementById('question').innerText = cur.q;
  document.getElementById('explainBox').classList.add('hidden');
  document.getElementById('nextBtn').classList.add('hidden');
  let box = document.getElementById('options');
  box.innerHTML = '';
  cur.o.forEach((opt,i)=>{
    let b = document.createElement('button');
    b.className = 'opt';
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
      document.getElementById('explainText').innerText = cur.ex || '';
      document.getElementById('explainBox').classList.remove('hidden');
      document.getElementById('nextBtn').classList.remove('hidden');
    };
    box.appendChild(b);
  });
}

function nextQ(){
  // FIX: If user clicks Next without answering, count it as wrong
  if(!questionAnswered){
    let cur = quiz[qIndex];
    let topic = cur.topic || 'General';
    if(!weakStats[topic]) weakStats[topic] = {total:0, correct:0};
    weakStats[topic].total++;
    questionAnswered = true;
  }
  if(qIndex < quiz.length-1){ qIndex++; loadQ(); }
  else finishQuiz();
}

function finishQuiz(){
  clearInterval(timerInt);
  // FIX: If user finishes on last question without answering it, count it as wrong
  if(!questionAnswered && quiz.length > 0){
    let cur = quiz[qIndex];
    if(cur){
      let topic = cur.topic || 'General';
      if(!weakStats[topic]) weakStats[topic] = {total:0, correct:0};
      weakStats[topic].total++;
    }
  }
  document.getElementById('quizBox').classList.add('hidden');
  document.getElementById('resultBox').classList.remove('hidden');
  document.getElementById('scoreText').innerText = 'You scored ' + score + ' / ' + quiz.length;
  document.getElementById('scoreDetail').innerText = currentExam + ' • ' + (currentExam==='JAMB' ? jambSelected.join(', ') : selectedSubjects.join(', '));
  document.getElementById('scoreMsg').innerText = score >= quiz.length*0.8 ? 'Excellent! Exam ready 🔥' : score >= quiz.length*0.5 ? 'Good! Keep pushing 💪' : 'Keep studying 📚';

  // FIX: Weak Points - Uses YOUR weakStats, not quizQuestions / userAnswers
  let weakList = [];
  for(let t in weakStats){
    let pct = weakStats[t].total > 0 ? (weakStats[t].correct / weakStats[t].total * 100) : 0;
    if(pct < 100){
      weakList.push(t + ' — You got ' + Math.round(pct) + '% in this topic');
    }
  }

  let weakest = '';
  let low = 101;
  for(let t in weakStats){
    let pct = weakStats[t].total > 0 ? (weakStats[t].correct / weakStats[t].total * 100) : 0;
    if(pct < low){ low = pct; weakest = t; }
  }

  let weakBox = document.getElementById('weakBox');
  let weakHtml = '';
  if(score === quiz.length){
    weakHtml = '<b>Great!</b> No weak point found.';
  } else if(weakList.length > 0){
    weakHtml = '<b>Weak Points to Review:</b><br>• ' + weakList.join('<br>• ') + '<br><br><span>Go to Study Notes and revise these topics.</span>';
  } else {
    // Fallback: failed but no topic was recorded - never say "Great"
    let fallbackTopics = currentExam === 'JAMB' ? jambSelected.join(', ') : selectedSubjects.join(', ');
    weakHtml = '<b>Weak Points to Review:</b><br>• ' + fallbackTopics + ' — You got ' + score + '/' + quiz.length + '. Review all topics in Study Notes.';
  }
  weakBox.innerHTML = weakHtml;

  let best = parseInt(localStorage.getItem('bestScore')||'0');
  if(score > best) localStorage.setItem('bestScore', score);
  localStorage.setItem('lastReview', currentExam + ' — ' + score + '/' + quiz.length + ' on ' + new Date().toLocaleDateString() + ' | Weak: ' + (weakest||'None'));
  localStorage.setItem('lastWeak', weakest||'None');
  let attempted = parseInt(localStorage.getItem('attempted')||'0') + quiz.length;
  localStorage.setItem('attempted', attempted);
  updateStats();
}

// MY NOTES
function saveMyNote(){
  let sub = document.getElementById('myNoteSubject').value;
  let topic = document.getElementById('myNoteTopic').value.trim();
  let txt = document.getElementById('myNoteText').value.trim();
  if(!txt){ alert('Write a note'); return; }
  let n = getMyNotes();
  n.unshift({sub, topic, txt});
  localStorage.setItem('prevailMyNotes', JSON.stringify(n));
  document.getElementById('myNoteText').value = '';
  renderMyNotes(); updateStats();
}

function renderMyNotes(){
  let n = getMyNotes();
  document.getElementById('myNotesList').innerHTML = !n.length ? '<p style="color:#888">No notes yet.</p>' : n.map(x=>'<div class="note-item"><b>'+x.sub+' • '+x.topic+'</b><br>'+x.txt+'</div>').join('');
}

// STUDY NOTES
function renderStudyNotes(){
  let cat = document.getElementById('studyCat').value;
  let subSel = document.getElementById('studySub');
  let list = cats[cat];
  subSel.innerHTML = list.map(s=>'<option>'+s+'</option>').join('');
  let sub = subSel.value;
  let notes = getStudy().filter(x=>x.sub===sub);
  document.getElementById('studyNotesList').innerHTML = !notes.length ? '<p style="color:#888">No study notes yet for '+sub+'. Admin will add soon.</p>' : notes.map(x=>'<div class="note-item"><b>'+x.topic+'</b><br>'+x.text+'</div>').join('');
}

function renderReview(){
  document.getElementById('reviewText').innerText = localStorage.getItem('lastReview') || 'No quiz yet.';
  document.getElementById('weakReview').innerHTML = '<div class="note-item"><b>Weak Point:</b> ' + (localStorage.getItem('lastWeak')||'None') + '</div>';
}

function showStreak(){
  alert('🔥 Your streak: ' + (localStorage.getItem('streak')||'1') + ' days! Come back daily to keep it.');
}

function updateStats(){
  document.getElementById('bestScore').innerText = localStorage.getItem('bestScore') || '0';
  document.getElementById('notesCount').innerText = getMyNotes().length;
  let attempted = parseInt(localStorage.getItem('attempted')||'0');
  let pct = Math.min(100, Math.round(attempted/180*100));
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').innerText = pct + '% covered';
  let streak = localStorage.getItem('streak') || '1';
  document.getElementById('streakVal').innerText = streak;
}

// INIT - runs when page loads
document.getElementById('myNoteSubject').innerHTML = subjects.map(s=>'<option>'+s+'</option>').join('');
renderSubjects();
updateStats();
renderStudyNotes();
