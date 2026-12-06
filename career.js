// career.js - Career Compass
let careerStep = 1;
let careerAnswers = { subjects: [], interests: [], strength: '', goal: '' };
let careerList = [];

function getCareers(){
  if(typeof careers !== 'undefined' && careers.length) return careers;
  if(typeof careerData !== 'undefined') return careerData;
  return [
    {name:"Medicine", cat:"Science & Health", desc:"Doctor, treat patients", subjects:"Biology, Chemistry, Physics", jamb:"English, Biology, Chemistry, Physics", jobs:"Doctor, Surgeon"},
    {name:"Law", cat:"Arts & Humanities", desc:"Lawyer, defend justice", subjects:"English, Government, CRS", jamb:"English, Literature, Government, CRS", jobs:"Lawyer, Judge"},
    {name:"Computer Science", cat:"Engineering & Technology", desc:"Build apps & software", subjects:"Maths, Physics", jamb:"English, Maths, Physics, Chemistry", jobs:"Developer, Data Analyst"},
    {name:"Accounting", cat:"Business & Management", desc:"Manage money & business", subjects:"Maths, Economics", jamb:"English, Maths, Economics, Government", jobs:"Accountant, Auditor"},
    {name:"Nursing", cat:"Science & Health", desc:"Care for patients", subjects:"Biology, Chemistry", jamb:"English, Biology, Chemistry, Physics", jobs:"Nurse, Midwife"},
    {name:"Engineering", cat:"Engineering & Technology", desc:"Build structures & machines", subjects:"Maths, Physics, Chemistry", jamb:"English, Maths, Physics, Chemistry", jobs:"Engineer"}
  ];
}

function startCareerDiscovery(){
  careerStep = 1;
  careerAnswers = { subjects: [], interests: [], strength: '', goal: '' };
  showSection('careerDiscoveryBox');
  renderDiscoveryStep();
}

function renderDiscoveryStep(){
  let c = document.getElementById('discoveryContent');
  let t = document.getElementById('discoveryStepText');
  let n = document.getElementById('discoveryNextBtn');
  if(!c) return;
  if(n) n.classList.remove('hidden');
  if(careerStep===1){
    if(t) t.innerText = 'Step 1 of 4: Favourite Subjects';
    c.innerHTML = ['Biology','Chemistry','Physics','Mathematics','English','Economics','Government','CRS','IRS','Agricultural Science','Computer Studies','Literature'].map(s=>`<label style="display:block;padding:8px;"><input type="checkbox" value="${s}" class="disc-sub"> ${s}</label>`).join('');
    if(n) n.innerText = 'Next';
  } else if(careerStep===2){
    if(t) t.innerText = 'Step 2 of 4: What do you enjoy?';
    c.innerHTML = ['Helping people','Building things','Numbers / Money','Talking / Writing','Science / Lab','Teaching others'].map(s=>`<label style="display:block;padding:8px;"><input type="checkbox" value="${s}" class="disc-int"> ${s}</label>`).join('');
    if(n) n.innerText = 'Next';
  } else if(careerStep===3){
    if(t) t.innerText = 'Step 3 of 4: Your Strength';
    c.innerHTML = `<select id="discStrength" style="width:100%;padding:12px;border-radius:10px;"><option>Memorising</option><option>Problem Solving</option><option>Communication</option><option>Creativity</option><option>Hands-on / Practical</option></select>`;
    if(n) n.innerText = 'Next';
  } else {
    if(t) t.innerText = 'Step 4 of 4: Your Goal';
    c.innerHTML = `<select id="discGoal" style="width:100%;padding:12px;border-radius:10px;"><option>University Degree</option><option>Polytechnic / College</option><option>Learn a Skill</option><option>Start a Business</option></select>`;
    if(n) n.innerText = 'See My Results';
  }
}

function saveDiscoveryStep(){
  if(careerStep===1){
    careerAnswers.subjects = Array.from(document.querySelectorAll('.disc-sub:checked')).map(x=>x.value);
  }
  if(careerStep===2){
    careerAnswers.interests = Array.from(document.querySelectorAll('.disc-int:checked')).map(x=>x.value);
  }
  if(careerStep===3){
    let s = document.getElementById('discStrength');
    if(s) careerAnswers.strength = s.value;
  }
  if(careerStep===4){
    let g = document.getElementById('discGoal');
    if(g) careerAnswers.goal = g.value;
  }
}

function nextDiscoveryStep(){
  saveDiscoveryStep();
  if(careerStep < 4){ careerStep++; renderDiscoveryStep(); }
  else { showCareerResults(); }
}

function scoreCareer(cr){
  let score = 0;
  let fav = (careerAnswers.subjects || []).join(' ').toLowerCase();
  let subs = (cr.subjects || '').toLowerCase();
  (careerAnswers.subjects || []).forEach(s=>{
    if(subs.includes(s.toLowerCase())) score += 3;
  });
  let ints = (careerAnswers.interests || []).join(' ').toLowerCase();
  if(ints.includes('helping') && (cr.cat.includes('Health') || cr.cat.includes('Education'))) score += 3;
  if(ints.includes('building') && cr.cat.includes('Engineering')) score += 3;
  if(ints.includes('numbers') && cr.cat.includes('Business')) score += 3;
  if(ints.includes('talking') && (cr.cat.includes('Arts') || cr.cat.includes('Education'))) score += 3;
  if(ints.includes('science') && cr.cat.includes('Science')) score += 3;
  if(ints.includes('teaching') && cr.cat.includes('Education')) score += 3;
  if(careerAnswers.strength === 'Problem Solving' && cr.cat.includes('Engineering')) score += 1;
  if(careerAnswers.strength === 'Communication' && cr.cat.includes('Arts')) score += 1;
  if(careerAnswers.strength === 'Creativity' && (cr.name.includes('Fashion') || cr.name.includes('Architecture') || cr.name.includes('Mass'))) score += 1;
  return score;
}

function showCareerResults(){
  let list = getCareers();
  let sorted = [...list].sort((a,b)=>scoreCareer(b)-scoreCareer(a));
  let top = sorted.slice(0,3);
  let box = document.getElementById('careerRecommendations');
  showSection('careerResultBox');
  if(box) box.innerHTML = top.map((cr,i)=>{
    let reason = 'Based on your favourite subjects and interests.';
    if(i===0) reason = 'Best match for your subjects and interests.';
    return `<div style="background:#f5f7fa;padding:14px;border-radius:12px;margin-bottom:10px;"><b>${i+1}. ${cr.name}</b><br>${cr.desc}<br><small>${reason}</small><br><small>JAMB: ${cr.jamb}</small><br><button class="btn-light" onclick="showCareerDetail('${cr.name}')">View Details</button></div>`;
  }).join('') + `<p class="small">Your choices: Subjects: ${(careerAnswers.subjects||[]).join(', ') || 'Not selected'} | Interests: ${(careerAnswers.interests||[]).join(', ') || 'Not selected'} | Strength: ${careerAnswers.strength || '-'} | Goal: ${careerAnswers.goal || '-'}</p>`;
}

function renderCareerLibrary(){
  let q = (document.getElementById('careerSearch')?.value || '').toLowerCase();
  let cat = document.getElementById('careerCategory')?.value || 'All';
  let list = getCareers().filter(cr => (cat==='All' || cr.cat===cat) && (cr.name.toLowerCase().includes(q) || cr.desc.toLowerCase().includes(q)));
  let el = document.getElementById('careerLibraryList');
  if(!el) return;
  el.innerHTML = !list.length ? '<p>No careers found.</p>' : list.map(cr=>`<div style="background:#f5f7fa;padding:14px;border-radius:12px;margin-bottom:10px;"><b>${cr.name}</b> • ${cr.cat}<br>${cr.desc}<br><button class="btn-light" onclick="showCareerDetail('${cr.name}')">View Details</button></div>`).join('');
}

function showCareerDetail(name){
  let cr = getCareers().find(x=>x.name===name) || getCareers()[0];
  document.getElementById('careerDetailTitle').innerText = cr.name;
  document.getElementById('careerDetailContent').innerHTML = `<p><b>Category:</b> ${cr.cat}</p><p>${cr.desc}</p><p><b>School Subjects:</b> ${cr.subjects}</p><p><b>JAMB Subjects:</b> ${cr.jamb}</p><p><b>Jobs:</b> ${cr.jobs}</p>`;
  window._currentCareer = cr.name;
  showSection('careerDetailBox');
}

function renderRoadmap(){
  let level = document.getElementById('roadmapLevel')?.value || 'SS3';
  let sel = document.getElementById('roadmapCareer');
  let list = getCareers();
  if(sel && !sel.options.length) sel.innerHTML = list.map(c=>`<option>${c.name}</option>`).join('');
  let career = sel?.value || list[0].name;
  let cr = list.find(x=>x.name===career) || list[0];
  let box = document.getElementById('roadmapContent');
  if(box) box.innerHTML = `<div style="background:#f5f7fa;padding:14px;border-radius:12px;"><b>${cr.name} — Roadmap for ${level}</b><br><br>1. Focus on school subjects for ${cr.name}: ${cr.subjects}<br>2. Get 5 credits including English and Mathematics in WAEC / NECO<br>3. JAMB subjects for ${cr.name}: ${cr.jamb}<br>4. Aim for 200 and above in JAMB<br>5. Apply to University / Polytechnic / College<br>6. Graduate + NYSC / Internship<br>7. Start your career as ${cr.name} — Jobs: ${cr.jobs}</div>`;
}

function sendCareerAIMessage(){
  let inp = document.getElementById('careerAIInput');
  let chat = document.getElementById('careerAIChat');
  if(!inp || !chat) return;
  let q = inp.value.trim();
  if(!q) return;
  // Show user message safely
  let userP = document.createElement('p');
  userP.innerHTML = '<b>You:</b> ';
  userP.appendChild(document.createTextNode(q));
  chat.appendChild(userP);
  let lower = q.toLowerCase();
  let ans = "Great question. For most courses in Nigeria, you need 5 credits including English and Mathematics in WAEC / NECO, plus JAMB. Tell me the exact career and your results and I will tell you if you qualify.";
  if(lower.includes('medicine')) ans = "Medicine: You need English, Biology, Chemistry, Physics in JAMB. Aim for 280 and above and 5 credits including English, Mathematics, Biology, Chemistry, Physics.";
  else if(lower.includes('law')) ans = "Law: JAMB = English, Literature, Government, CRS. You need 5 credits including English and Literature.";
  else if(lower.includes('computer') || lower.includes('engineering')) ans = "Computer / Engineering: JAMB = English, Mathematics, Physics, Chemistry. Focus on Mathematics and Physics.";
  else if(lower.includes('nursing')) ans = "Nursing: JAMB = English, Biology, Chemistry, Physics. You need 5 credits including English, Mathematics, Biology, Chemistry, Physics.";
  else if(lower.includes('account') || lower.includes('business') || lower.includes('marketing')) ans = "Accounting / Business / Marketing: JAMB = English, Mathematics, Economics, Government. Focus on Mathematics and Economics.";
  else if(lower.includes('d7') || lower.includes('fail') || lower.includes('credit')) ans = "For university admission, you generally need at least 5 credits including English and Mathematics. D7 is not a credit. You can rewrite WAEC / NECO to improve it, or consider Polytechnic / College options. Tell me your exact results for a clearer answer.";
  let aiP = document.createElement('p');
  aiP.innerHTML = '<b>Career AI:</b> ';
  aiP.appendChild(document.createTextNode(ans));
  chat.appendChild(aiP);
  inp.value = '';
}

function askCareerAI(){
  let name = window._currentCareer || 'this career';
  showSection('careerAIBox');
  let ctx = document.getElementById('careerAIContext');
  if(ctx) ctx.innerText = 'Ask about ' + name + ' — requirements, JAMB subjects, salary, schools.';
}
