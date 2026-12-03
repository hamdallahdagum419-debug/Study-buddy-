// admin.js - ADMIN ONLY
// Hidden Admin: open with #admin + PIN 2026
// Admin can add Questions + Study Notes

function checkAdmin(){
  if(location.hash === '#admin'){
    document.getElementById('welcomePage').classList.add('hidden');
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('adminBox').classList.remove('hidden');
  }
}

function adminLogin(){
  if(document.getElementById('adminPin').value === '2026'){
    document.getElementById('adminLogin').classList.add('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');
  } else {
    alert('Wrong PIN');
  }
}

function adminAddQ(){
  let sub = document.getElementById('adminQSub').value;
  let topic = document.getElementById('adminQTopic').value || 'General';
  let q = document.getElementById('adminQ').value;
  let opts = document.getElementById('adminOpts').value.split(',');
  let ans = parseInt(document.getElementById('adminAns').value) - 1;
  let ex = document.getElementById('adminEx').value;

  if(!q || opts.length < 2){ alert('Fill question and options'); return; }
  if(ans < 0 || ans > 3){ alert('Correct answer must be 1-4'); return; }

  let all = getQ();
  if(!all[sub]) all[sub] = [];
  all[sub].push({q, o: opts, a: ans, ex, topic});
  localStorage.setItem('prevailQs', JSON.stringify(all));
  document.getElementById('adminMsg').innerText = 'Question added to ' + sub + '!';
  document.getElementById('adminQ').value = '';
  document.getElementById('adminOpts').value = '';
  document.getElementById('adminEx').value = '';
}

function adminAddNote(){
  let cat = document.getElementById('adminNcat').value;
  let sub = document.getElementById('adminNsub').value;
  let topic = document.getElementById('adminNtopic').value || 'General';
  let text = document.getElementById('adminNtext').value;

  if(!text){ alert('Write note'); return; }

  let n = getStudy();
  // If using default notes, start fresh list with new note on top
  // Keep default notes too by pushing new one
  n.unshift({cat, sub, topic, text});
  localStorage.setItem('prevailStudy', JSON.stringify(n));
  document.getElementById('adminMsg').innerText = 'Study note added!';
  document.getElementById('adminNtext').value = '';
}

// INIT Admin selects
document.getElementById('adminQSub').innerHTML = subjects.map(s=>'<option>'+s+'</option>').join('');
document.getElementById('adminNsub').innerHTML = subjects.map(s=>'<option>'+s+'</option>').join('');
