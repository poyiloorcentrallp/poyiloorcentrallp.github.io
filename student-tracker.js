/* Optional PCLPS practice logging. No marks, answers, email or device identifiers. */
(() => {
'use strict';
const ENDPOINT="https://script.google.com/macros/s/AKfycbys0Jxwmbo6KD9w1Od9VGj4dTQwXk0lsY_CzuIrmoNV5Fn8LuU8hqhGkSBgWEAsr3pSJw/exec";
const KEY='pclps.practice.session.v1';
const game=document.body.dataset.activity==='code-quest';
const tabs=document.getElementById('tabs');
const activity=document.getElementById('activity');
const main=document.querySelector('main');
if(!activity || !main || (!tabs&&!game))return;
const grade=game?5:Math.max(1,Math.min(5,Number(new URLSearchParams(location.search).get('class'))||1));
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const valid=p=>p&&typeof p.name==='string'&&p.name.trim().length>0&&p.name.length<=80&&Number.isInteger(p.studentClass)&&p.studentClass>=1&&p.studentClass<=5&&p.consent===true;
let profile=null,guest=false,started=new Set(),completed=new Set();
function restore(){try{const v=JSON.parse(sessionStorage.getItem(KEY)||'null');if(valid(v))profile=v;else if(v?.guest===true)guest=true;}catch{}}
function persist(){try{sessionStorage.setItem(KEY,JSON.stringify(profile||{guest:true}));}catch{}}
function clear(){profile=null;guest=false;started.clear();completed.clear();try{sessionStorage.removeItem(KEY);}catch{}}
function eventLabel(){return game?'Code Quest':tabs.querySelector('button[aria-pressed="true"]')?.textContent.trim()||'';}
function labelFor(name){return profile&&profile.studentClass!==grade?'Class '+grade+' · '+name:name;}
function send(activityName,status){
 if(!profile||!valid(profile))return;
 const body=JSON.stringify({name:profile.name,studentClass:profile.studentClass,activity:activityName,status});
 // Google Apps Script is cross-origin: the write-only request has an opaque response.
 // Do not display any claim that a row was saved. A teacher verifies it in the Sheet.
 fetch(ENDPOINT,{method:'POST',mode:'no-cors',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},body,keepalive:true}).catch(()=>{notice.textContent='Connection unavailable. You can keep learning.';});
}
function start(name){if(!profile||!name||started.has(name))return;started.add(name);send(labelFor(name),'Started');}
function complete(name){if(!profile||!name||completed.has(name))return;start(name);completed.add(name);send(labelFor(name),'Completed');}
const bar=el('div',undefined,'pclps-profile-bar');
const who=el('div','','pclps-profile-who'),notice=el('p','','pclps-profile-notice');
const change=el('button','Change student','pclps-profile-change');change.type='button';
bar.append(who,change,notice);(tabs||activity).before(bar);
function refresh(){who.textContent=profile?'👋 '+profile.name+' · Class '+profile.studentClass:'Guest mode';change.textContent=profile?'Change / sign out':'Join as student';notice.textContent=profile?'Activity use is recorded for your teachers. No marks or answers are sent.':'No personal activity records are sent in guest mode.';}
const dialog=el('dialog',undefined,'pclps-join');dialog.setAttribute('aria-labelledby','pclps-join-title');
const form=el('form',undefined,'pclps-join-card');
const title=el('h2','Welcome, student!');title.id='pclps-join-title';
const intro=el('p','സ്വാഗതം! പേര്, ക്ലാസ് നൽകി പഠനം ആരംഭിക്കൂ. / Enter your name and class, or learn as a guest.');
const nameLabel=el('label','Student name / കുട്ടിയുടെ പേര്');nameLabel.htmlFor='pclps-student-name';
const name=el('input');name.id='pclps-student-name';name.type='text';name.maxLength=80;name.autocomplete='off';name.placeholder='Your name';name.required=true;
const gradeLabel=el('label','Class / ക്ലാസ്');gradeLabel.htmlFor='pclps-student-class';
const choice=el('select');choice.id='pclps-student-class';
for(let i=1;i<=5;i++){const option=el('option','Class '+i);option.value=String(i);choice.append(option);}choice.value=String(grade);
const privacy=el('p','നിങ്ങളുടെ പേര്, ക്ലാസ്, activity, നില, സമയം എന്നിവ സ്കൂളിന്റെ സ്വകാര്യ Google Sheet-ൽ അധ്യാപകർക്കായി രേഖപ്പെടുത്തും. ഉത്തരങ്ങളും മാർക്കുകളും അയയ്ക്കില്ല. രക്ഷിതാവിന്റെ അറിവും അനുമതിയും ഉണ്ടെങ്കിൽ മാത്രം Join ചെയ്യുക.','pclps-privacy-note');
const consentLabel=el('label',undefined,'pclps-consent');const consent=el('input');consent.type='checkbox';consent.required=true;consentLabel.append(consent,el('span','രക്ഷിതാവിന്റെ അനുമതിയോടെ വിവരങ്ങൾ രേഖപ്പെടുത്താൻ സമ്മതിക്കുന്നു. / I have parent or guardian permission.'));
const join=el('button','Join & Start Learning');join.type='submit';join.disabled=true;
const skip=el('button','Continue as guest / പേര് നൽകാതെ പഠിക്കാം','pclps-guest');skip.type='button';
const err=el('p','','pclps-join-error');err.setAttribute('role','status');
form.append(title,intro,nameLabel,name,gradeLabel,choice,privacy,consentLabel,join,skip,err);dialog.append(form);document.body.append(dialog);
function validate(){join.disabled=!name.value.trim()||!consent.checked;}
name.addEventListener('input',validate);consent.addEventListener('change',validate);
function open(){name.value='';choice.value=String(grade);consent.checked=false;err.textContent='';validate();if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
function close(){if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');refresh();}
function asGuest(){clear();guest=true;persist();close();}
skip.addEventListener('click',asGuest);
dialog.addEventListener('cancel',e=>{e.preventDefault();asGuest();});
form.addEventListener('submit',e=>{e.preventDefault();const v=name.value.trim(),c=Number(choice.value);if(!v||v.length>80||/[\r\n\t]/.test(v)||!consent.checked||!Number.isInteger(c)||c<1||c>5){err.textContent='Please enter a valid name and class.';return;}clear();profile={name:v,studentClass:c,consent:true};persist();close();send('Student Hub','Joined');start(eventLabel());});
change.addEventListener('click',()=>{clear();refresh();open();});
restore();
refresh();
if(profile)start(eventLabel());else if(!guest)open();
if(tabs)tabs.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!tabs.contains(b))return;
 const name=b.textContent.trim();if(name==='Code Quest')return; // tracked in focused game page
 queueMicrotask(()=>start(name));
});
let previousCelebration=null;
new MutationObserver(()=>{
 const celebration=document.querySelector('.dl-celebration');
 if(celebration&&celebration!==previousCelebration){previousCelebration=celebration;complete(eventLabel());}
 if(!celebration)previousCelebration=null;
}).observe(document.body,{childList:true,subtree:true});
})();
