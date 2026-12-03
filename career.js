// career.js - Career Compass
let careerStep = 1;
let careerAnswers = {};
let careerList = [];

function getCareers(){
  if(typeof careers !== 'undefined' && careers.length) return careers;
  if(typeof careerData !== 'undefined') return careerData;
  // fallback if careerData.js missing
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
  careerStep = 1; careerAnswers = {};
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
    c.innerHTML = ['Biology','Chemistry','Physics','Maths','English','Economics','Government','CRS / IRS'].map(s=>`<label style="display:block;padding:8px;"><input type="checkbox" value="${s}" class="disc-sub"> ${s}</label>`).join('');
  } else if(careerStep===2){
    if(t) t.innerText = 'Step 2 of 4: What do you enjoy?';
    c.innerHTML = ['Helping people','Building things','Numbers / Money','Talking / Writing','Science / Lab','Teaching others'].map(s=>`<label style="display:block;padding:8px;"><input type="checkbox" value="${s}" class="disc-int"> ${s}</label>`).join('');
  } else if(careerStep===3){
    if(t) t.innerText = 'Step 3 of 4: Your Strength';
    c.innerHTML = `<select id="discStrength" style="width:100%;padding:12px;border-radius:10px;"><option>Memorising</option><option>Problem Solving</option><option>Communication</option><option>Creativity</option><option>Hands-on / Practical</option></select>`;
  } else {
    if(t) t.innerText = 'Step 4 of 4: Your Goal';
    c.innerHTML = `<select id="discGoal" style="width:100%;padding:12px;border-radius:10px;"><option>University Degree</option><option>Polytechnic / College</option><option>Learn a Skill</option><option>Start a Business</option></select>`;
  }
}

function nextDiscoveryStep(){
  if(careerStep < 4){ careerStep++; renderDiscoveryStep(); }
  else { showCareerResults(); }
}

function showCareerResults(){
  let list = getCareers();
  let box = document.getElementById('careerRecommendations');
  showSection('careerResultBox');
  if(box) box.innerHTML = list.slice(0,3).map((cr,i)=>`<div style="background:#f5f7fa;padding:14px;border-radius:12px;margin-bottom:10px;"><b>${i+1}. ${cr.name}</b><br>${cr.desc}<br><small>JAMB: ${cr.jamb}</small><br><button class="btn-light" onclick="showCareerDetail('${cr.name}')">View Details →</button></div>`).join('');
}

function renderCareerLibrary(){
  let q = (document.getElementById('careerSearch')?.value || '').toLowerCase();
  let cat = document.getElementById('careerCategory')?.value || 'All';
  let list = getCareers().filter(cr => (cat==='All' || cr.cat===cat) && (cr.name.toLowerCase().includes(q) || cr.desc.toLowerCase().includes(q)));
  let el = document.getElementById('careerLibraryList');
  if(!el) return;
  el.innerHTML = !list.length ? '<p>No careers found.</p>' : list.map(cr=>`<div style="background:#f5f7fa;padding:14px;border-radius:12px;margin-bottom:10px;"><b>${cr.name}</b> • ${cr.cat}<br>${cr.desc}<br><button class="btn-light" onclick="showCareerDetail('${cr.name}')">View Details →</button></div>`).join('');
}

function showCareerDetail(name){
  let cr = getCareers().find(x=>x.name===name) || getCareers()[0];
  document.getElementById('careerDetailTitle').innerText = cr.name;
  document.getElementById('careerDetailContent').innerHTML = `<p><b>Category:</b> ${cr.cat}</p><p>${cr.desc}</p><p><b>JAMB Subjects:</b> ${cr.jamb}</p><p><b>Jobs:</b> ${cr.jobs}</p>`;
  window._currentCareer = cr.name;
  showSection('careerDetailBox');
}

function renderRoadmap(){
  let level = document.getElementById('roadmapLevel')?.value || 'SS3';
  let sel = document.getElementById('roadmapCareer');
  let list = getCareers();
  if(sel && !sel.options.length) sel.innerHTML = list.map(c=>`<option>${c.name}</option>`).join('');
  let career = sel?.value || list[0].name;
  let box = document.getElementById('roadmapContent');
  if(box) box.innerHTML = `<div style="background:#f5f7fa;padding:14px;border-radius:12px;"><b>${career} — Roadmap for ${level}</b><br><br>1. Focus on JAMB subjects for ${career}<br>2. Score 200+ in JAMB<br>3. Apply to University / Polytechnic<br>4. Graduate + NYSC / Internship<br>5. Start your career as ${career}</div>`;
}

function sendCareerAIMessage(){
  let inp = document.getElementById('careerAIInput');
  let chat = document.getElementById('careerAIChat');
  if(!inp || !chat) return;
  let q = inp.value.trim();
  if(!q) return;
  chat.innerHTML += `<p><b>You:</b> ${q}</p>`;
  let ans = "Great question. For most courses in Nigeria, you need 5 credits including English & Maths in WAEC/NECO, plus JAMB. Tell me the exact career and your results and I will tell you if you qualify.";
  if(q.toLowerCase().includes('medicine')) ans = "Medicine: You need English, Biology, Chemistry, Physics in JAMB. Aim for 280+ and 5 credits including English, Maths, Biology, Chemistry, Physics.";
  if(q.toLowerCase().includes('law')) ans = "Law: JAMB = English, Literature, Government, CRS. You need 5 credits including English and Literature.";
  if(q.toLowerCase().includes('computer') || q.toLowerCase().includes('engineering')) ans = "Computer / Engineering: JAMB = English, Maths, Physics, Chemistry. Focus on Maths & Physics.";
  chat.innerHTML += `<p><b>Career AI:</b> ${ans}</p>`;
  inp.value = '';
}

function askCareerAI(){
  let name = window._currentCareer || 'this career';
  showSection('careerAIBox');
  let ctx = document.getElementById('careerAIContext');
  if(ctx) ctx.innerText = 'Ask about ' + name + ' — requirements, JAMB subjects, salary, schools.';
}
