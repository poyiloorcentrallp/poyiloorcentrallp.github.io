/* PCLPS class-wise practice extension. No accounts, analytics or saved marks. */
(() => {
'use strict';
const standaloneCodeQuest = document.body?.dataset.activity === 'code-quest';
const grade = standaloneCodeQuest ? 5 : Number(new URLSearchParams(location.search).get('class')) || 1;
const tabs = document.getElementById('tabs'), panel = document.getElementById('activity');
if ((!tabs && !standaloneCodeQuest) || !panel || grade < 1 || grade > 5 || !Number.isInteger(grade)) return;
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent=text; if(cls)n.className=cls; return n; };
const shuffle = arr => {let out=[...arr]; for(let i=out.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];} return out;};
let area, status;
function start(title, intro) {
 panel.replaceChildren(); panel.append(el('p','NEW ACTIVITY · CLASS '+grade,'dl-kicker'),el('h3',title),el('p',intro));
 area=el('div',undefined,'dl-area'); status=el('p','','dl-status');status.setAttribute('role','status');panel.append(area,status);
}
let celebrationPending=false;
function celebrate(message){
 if(celebrationPending || document.querySelector('.dl-celebration'))return;
 celebrationPending=true;
 queueMicrotask(()=>{
  celebrationPending=false;
  const previous=document.activeElement;
  const overlay=el('div',undefined,'dl-celebration');overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Success');
  const card=el('div',undefined,'dl-celebration-card');
  card.append(el('div','🎉','dl-celebration-icon'),el('h2','SUCCESS!'),el('h3','YOU ARE A WINNER!'),el('p','മിടുക്കൻ! / മിടുക്കി!'),el('p',message));
  const next=Array.from(panel.querySelectorAll('button')).find(b=>!b.disabled&&/^(Next|Finish|Play again)/i.test(b.textContent));
  const close=()=>{overlay.remove();if(previous&&previous.isConnected)previous.focus();};
  const go=button(next?'Next challenge →':'Continue →',()=>{close();if(next&&next.isConnected&&!next.disabled)next.click();},card,'dl-button dl-celebration-next');
  overlay.append(card);document.body.append(overlay);go.focus();
  overlay.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Tab'){e.preventDefault();go.focus();}});
 });
}
const isSuccess=s=>/^(⭐|🌟|🏆|💡)/u.test(s)&&!/One step forward|Great match|not |try again/i.test(s);
function say(s){status.textContent=s;if(isSuccess(s))celebrate(s)}
// Apply the same central success feedback to pre-existing activity widgets.
if(typeof MutationObserver!=='undefined'){
 let lastFeedback='';
 new MutationObserver(()=>{const f=panel.querySelector('.feedback');const t=f?f.textContent.trim():'';
 if(t&&t!==lastFeedback&&(/^(⭐|🏆|🌟)/u.test(t)||/^Well done/i.test(t)))celebrate(t);
 lastFeedback=t;
 }).observe(panel,{subtree:true,childList:true,characterData:true});
}
function button(label, action, parent=area, cls='dl-button'){
 const b=el('button',label,cls);b.type='button';b.onclick=action;parent.append(b);return b;
}
function row(parent=area){const r=el('div',undefined,'dl-row');parent.append(r);return r;}
function visual(s,parent=area){const p=el('div',s,'dl-visual');parent.append(p);return p;}
function introText(s,parent=area){parent.append(el('p',s));}
function numberInput(label,parent=area){const l=el('label',label,'dl-label'); const input=el('input');input.type='number';input.inputMode='numeric';l.append(input);parent.append(l);return input;}
function quiz(title,intro,questions,extras){
 let i=0;const bank=shuffle(questions);
 function show(){
  start(title,intro); const [prompt,choices,correct,hint]=bank[i];introText('Challenge '+(i+1)+' / '+bank.length);
  visual(prompt); if(extras)extras(prompt);
  const r=row();let solved=false;shuffle(choices).forEach(option=>button(option,()=>{if(solved)return;if(option===correct){solved=true;say('⭐ Correct! '+hint);for(const b of r.children)b.disabled=true;next.disabled=false;}else say('Try again. '+hint);},r));
  const next=button(i===bank.length-1?'Finish':'Next challenge →',()=>{i++;if(i<bank.length)show();else{start(title,'Experiments complete!');visual('🌟 Well done!');button('Play again',()=>quiz(title,intro,questions,extras));}});next.disabled=true;
 }
 show();
}
function order(title,intro,questions){
 let i=0,items=[];
 function show(){start(title,intro);const [prompt,target]=questions[i];visual(prompt);introText('Tap the tiles in order.');const placed=visual('…');const r=row();items=[];
 shuffle(target).forEach((v)=>{let b=button(v,()=>{items.push(v);b.disabled=true;placed.textContent=items.join('  →  ');if(items.length===target.length){if(items.every((x,j)=>x===target[j])){say('⭐ Correct order!');next.disabled=false;}else say('Not quite. Reset and try a different order.');}},r);});
 button('Reset',show);const next=button('Next →',()=>{i=(i+1)%questions.length;show()});next.disabled=true;
 }
 show();
}
const letter=()=>quiz('അക്ഷരമുറ്റം','ചിത്രം നോക്കി ശരിയായ ആദ്യ അക്ഷരം തിരഞ്ഞെടുക്കൂ.',[
 ['🥭 മാങ്ങ',['മ','ക','പ'],'മ','മാങ്ങ — മ'],['🐘 ആന',['അ','ആ','ഇ'],'ആ','ആന — ആ'],['🐦 പക്ഷി',['പ','ച','ത'],'പ','പക്ഷി — പ'],['🐈 പൂച്ച',['പ','മ','ന'],'പ','പൂച്ച — പ'],['🌸 പൂവ്',['ക','പ','വ'],'പ','പൂവ് — പ'],['🐟 മീൻ',['ന','മ','ത'],'മ','മീൻ — മ']]);
function listen(){
 const qs=[['cat','🐈','🐕','🐟'],['dog','🐕','🐈','🐘'],['apple','🍎','🍌','🍇'],['bird','🐦','🐝','🐢'],['fish','🐟','🐸','🦋']];
 let i=0; function show(){start('Listen & Find','Listen to a word. Choose its picture.');introText('Word '+(i+1)+' / '+qs.length);const [word,correct,...wrong]=qs[i];let solved=false;
 button('🔊 Listen',()=>{if(!('speechSynthesis' in window)){say('Audio unavailable; use Show word.');return;} const utter=new SpeechSynthesisUtterance(word);utter.lang='en-IN';utter.rate=.75;window.speechSynthesis.cancel();window.speechSynthesis.speak(utter);});
 button('Show word',()=>say(word));let r=row();const labels={ '🐈':'Cat','🐕':'Dog','🐟':'Fish','🐘':'Elephant','🍎':'Apple','🍌':'Banana','🍇':'Grapes','🐦':'Bird','🐝':'Bee','🐢':'Turtle','🐸':'Frog','🦋':'Butterfly' };shuffle([correct,...wrong]).forEach(v=>{let b=button(v,()=>{if(solved)return;if(v===correct){solved=true;say('⭐ '+word+'!');next.disabled=false;}else say('Listen again.');},r,'dl-button dl-picture');b.setAttribute('aria-label',labels[v]);});const next=button('Next →',()=>{i=(i+1)%qs.length;show()});next.disabled=true;
 } show();
}
const shapes=()=>quiz('Shape Factory','Choose the matching shape.',[
 ['A shape with three sides',['▲ Triangle','■ Square','● Circle'],'▲ Triangle','A triangle has three sides.'],['A shape with no corners',['● Circle','◆ Diamond','▲ Triangle'],'● Circle','A circle has no corners.'],['Four equal sides and four right angles',['▭ Rectangle','■ Square','▲ Triangle'],'■ Square','A square has four equal sides.'],['Like a door',['▭ Rectangle','● Circle','▲ Triangle'],'▭ Rectangle','A door is usually rectangular.'],['Like a ball in 3D',['Cube','Sphere','Cone'],'Sphere','A sphere is round in every direction.']]);
const patterns=()=>quiz('Pattern Train','Find the missing carriage.',[
 ['🔴 🔵 🔴 🔵 ?',['🔴','🔵','🟢'],'🔴','Red and blue repeat.'],['⭐ ⭐ 🌙 ⭐ ⭐ ?',['⭐','🌙','☀️'],'🌙','Two stars then a moon.'],['▲ ● ■ ▲ ● ?',['▲','●','■'],'■','Triangle, circle, square repeat.'],['1 2 1 2 ?',['1','2','3'],'1','1 and 2 repeat.'],['🍎 🍌 🍌 🍎 ?',['🍌','🍎','🍇'],'🍌','Apple, banana, banana repeat.']]);
function clock(){
 const times=[[3,0],[7,30],[9,15],[5,45],[12,0]];let i=0;
 function show(){start('Clock Master','Move the hour and minute hands to match the time.');const [h,m]=times[i];visual('Set '+h+':'+String(m).padStart(2,'0'));let hour=12,minute=0;const face=el('div',undefined,'dl-clock');area.append(face);
 for(let n=1;n<=12;n++){const mark=el('span',String(n),'dl-clock-num');const angle=n*Math.PI/6;mark.style.left=(50+40*Math.sin(angle))+'%';mark.style.top=(50-40*Math.cos(angle))+'%';face.append(mark);}
 const hh=el('div',undefined,'dl-hand dl-hour'),mm=el('div',undefined,'dl-hand dl-minute');face.append(hh,mm,el('div',undefined,'dl-clock-center'));const display=visual('');function draw(){hh.style.transform='translateX(-50%) rotate('+((hour%12)*30+minute/2)+'deg)';mm.style.transform='translateX(-50%) rotate('+minute*6+'deg)';display.textContent=hour+':'+String(minute).padStart(2,'0');face.setAttribute('aria-label','Clock shows '+display.textContent);}draw();
 const r=row();button('Hour −',()=>{hour=(hour+10)%12+1;draw()},r);button('Hour +',()=>{hour=hour%12+1;draw()},r);button('Minute −',()=>{minute=(minute+55)%60;draw()},r);button('Minute +',()=>{minute=(minute+5)%60;draw()},r);
 button('Check',()=>{if(hour===h&&minute===m){say('⭐ Correct time!');next.disabled=false;}else say('Check the short hour hand and long minute hand.');});const next=button('Next →',()=>{i=(i+1)%times.length;show()});next.disabled=true;
 }show();
}
const words=()=>order('Word Factory','Build the word using the letter tiles.',[['🐈 CAT',['C','A','T']],['🐟 FISH',['F','I','S','H']],['🌞 SUN',['S','U','N']],['🥭 മാങ്ങ',['മാ','ങ്ങ']],['മരം · Tree',['മ','രം']],['വീട് · House',['വീ','ട്']]]);
function memory(){start('Memory Match','Turn over two cards at a time to find identical pictures.');let cards=shuffle(['🐱','🐶','🍎','🍌','🌻','🐟'].flatMap(x=>[x,x]));let first=-1,matched=new Set(),locked=false,moves=0;const r=el('div',undefined,'dl-memory');area.append(r);let bs=cards.map((v,i)=>button('?',()=>{if(locked||matched.has(i)||i===first)return;bs[i].textContent=v;bs[i].setAttribute('aria-label',v);if(first<0){first=i;return;}moves++;const j=first;first=-1;if(cards[j]===v){matched.add(i);matched.add(j);bs[i].disabled=bs[j].disabled=true;say(matched.size===cards.length?'🌟 All pairs found in '+moves+' moves!':'Great match!');}else{locked=true;say('Different pictures. Remember their places.');setTimeout(()=>{bs[i].textContent=bs[j].textContent='?';bs[i].setAttribute('aria-label','Card '+(i+1));bs[j].setAttribute('aria-label','Card '+(j+1));locked=false;},850);}},r,'dl-button dl-picture'));bs.forEach((b,i)=>b.setAttribute('aria-label','Card '+(i+1)));button('Restart',memory);}
const ladder=()=>order('Number Ladder','Arrange the numbers in the requested order.',[['Smallest → largest',['2','7','11','15']],['Largest → smallest',['20','17','13','5']],['Smallest → largest',['9','12','25','31']],['Largest → smallest',['42','29','18','6']]]);
function shop(budgetMode=false){
 const missions=budgetMode?[[150,[['Notebook',35,'📒',2],['Pencil',10,'✏️',3],['Eraser',8,'🧽',1],['Ruler',15,'📏',1]]],[120,[['Rice',45,'🍚',1],['Milk',28,'🥛',2],['Banana',5,'🍌',3]]]]:[[50,[['Apple',12,'🍎',2],['Pencil',5,'✏️',1],['Mango',10,'🥭',1]]],[100,[['Notebook',25,'📒',2],['Pen',10,'🖊️',1],['Eraser',5,'🧽',2]]]];
 let i=0;function show(){const [budget,goods]=missions[i];let counts=goods.map(()=>0);start(budgetMode?'Budget Challenge':'Little Shopkeeper','Buy everything on the list, stay within the budget, then calculate the change.');visual('Budget ₹'+budget);introText('Shopping list: '+goods.map(([n,p,icon,q])=>q+' × '+n).join(' · '));const grid=el('div',undefined,'dl-goods');area.append(grid);let totals=visual('Total ₹0');
 const countEls=[];const update=()=>{const total=goods.reduce((s,g,j)=>s+g[1]*counts[j],0);totals.textContent='Total ₹'+total;countEls.forEach((e,j)=>e.textContent=counts[j]);next.disabled=true;return total;};
 goods.forEach(([n,p,icon],j)=>{const card=el('div',undefined,'dl-tile');grid.append(card);card.append(el('div',icon,'dl-visual'),el('strong',n+' · ₹'+p));let r=row(card);button('−',()=>{counts[j]=Math.max(0,counts[j]-1);update();},r);const ct=el('b','0');countEls.push(ct);r.append(ct);button('+',()=>{counts[j]=Math.min(20,counts[j]+1);update();},r);});
 const input=numberInput('Change (₹)');button('Check shopping',()=>{let total=update();if(!goods.every((g,j)=>g[3]===counts[j])){say('Check the quantities on your shopping list.');return;}if(total>budget){say('Over budget. Remove items.');return;}if(input.value!==''&&Number(input.value)===budget-total){say('⭐ Correct shopping and change!');next.disabled=false;}else say('Subtract the total from your budget.');});const next=button('Next mission →',()=>{i=(i+1)%missions.length;show()});next.disabled=true;
 }show();
}
const story=()=>order('Story Sequencer','Put the events in a sensible order.',[['🌱 Planting a seed',['🫘 Plant seed','💧 Water soil','🌱 Shoot grows','🌻 Flower blooms']],['🎒 Getting ready for school',['🛏 Wake up','🪥 Brush teeth','🎒 Pack bag','🏫 Go to school']],['📚 Borrow a book',['Choose a book','Borrow it','Read it','Return it']]]);
function multiplication(){const paths=[[2,3,4,5],[3,4,5,6],[4,5,6,7]];let level=0;function show(){start('Multiplication Maze','Choose the correct stepping stone to move towards the finish.');let step=0;const n=paths[level];let track=visual('🚩 ○ ○ ○ ○ 🏁'),prompt=visual('');const options=row();const next=button('Next maze →',()=>{level=(level+1)%paths.length;show()});next.disabled=true;function render(){options.replaceChildren();track.textContent='🚩 '+n.map((_,j)=>j<step?'✅':'○').join(' ')+' 🏁';if(step===n.length){prompt.textContent='🏆 Finish!';next.disabled=false;say('🏆 You completed the maze!');return;}const a=n[step],b=level+2,answer=a*b;prompt.textContent=a+' × '+b+' = ?';shuffle([answer,answer+b,answer-b]).forEach(v=>button(String(v),()=>{if(v===answer){step++;say('⭐ One step forward!');render();}else say('Try counting '+b+' groups of '+a+'.');},options));}render();}show();}
const habitat=()=>quiz('Habitat Explorer','Where does each animal usually live?', [['🐠 Fish',['Pond','Desert','Tree'],'Pond','Fish live in water.'],['🐪 Camel',['Ocean','Desert','Pond'],'Desert','Camels can live in dry desert habitats.'],['🐒 Monkey',['Forest','Ocean','Iceberg'],'Forest','Many monkeys live in forests.'],['🐸 Frog',['Polar ice','Pond edge','Dry sand'],'Pond edge','Frogs need moisture and many live near freshwater.'],['🐬 Dolphin',['Sea','Forest','Desert'],'Sea','Dolphins live in water.']]);
function fraction(){const qs=[[4,1],[4,3],[8,3],[2,1],[6,5]];let i=0;function show(){const [d,n]=qs[i];let selected=new Set();start('Fraction Lab','Select equal slices to make the requested fraction.');visual('Make '+n+'/'+d);const pie=el('div',undefined,'dl-pie');pie.setAttribute('role','img');area.append(pie);let count=visual('0/'+d);let r=row();function draw(){let stops=Array.from({length:d},(_,j)=>(selected.has(j)?'#efb447':'#dce8df')+' '+j*360/d+'deg '+(j+1)*360/d+'deg');pie.style.background='repeating-conic-gradient(transparent 0deg,transparent '+(360/d-2)+'deg,#6b786a '+(360/d-2)+'deg '+360/d+'deg),conic-gradient('+stops.join(',')+')';count.textContent=selected.size+'/'+d;pie.setAttribute('aria-label',count.textContent+' slices selected');next.disabled=true;}for(let j=0;j<d;j++){let b=button(String(j+1),()=>{if(selected.has(j))selected.delete(j);else selected.add(j);b.setAttribute('aria-pressed',String(selected.has(j)));draw();},r);b.setAttribute('aria-label','Slice '+(j+1));b.setAttribute('aria-pressed','false');}button('Check',()=>{if(selected.size===n){say('⭐ '+n+' of '+d+' equal parts!');next.disabled=false;}else say('Choose exactly '+n+' slices.');});const next=button('Next →',()=>{i=(i+1)%qs.length;show()});next.disabled=true;draw();}show();}
function kerala(){const districts=['Kasaragod','Kannur','Wayanad','Kozhikode','Malappuram','Palakkad','Thrissur','Ernakulam','Idukki','Kottayam','Alappuzha','Pathanamthitta','Kollam','Thiruvananthapuram'];const qs=[['Find our school district','Kannur','Poyiloor is in Kannur district.'],['Find Kerala’s capital district','Thiruvananthapuram','The state capital is Thiruvananthapuram.'],['Find the district of Munnar','Idukki','Munnar is in Idukki.'],['Find the northernmost district','Kasaragod','Kasaragod is at the northern end of Kerala.'],['Find the district of Bekal Fort','Kasaragod','Bekal Fort is in Kasaragod.']];let i=0;function show(){start('Kerala Explorer','Explore districts using a simplified north-to-south district guide (not a boundary map).');visual(qs[i][0]);const guide=el('div',undefined,'dl-districts');area.append(guide);introText('North ↑ · Arabian Sea to the west',guide);districts.forEach((d,j)=>button(d,()=>{if(d===qs[i][1]){say('⭐ '+qs[i][2]);next.disabled=false;}else say('Try another district.');},guide));introText('South ↓',guide);const next=button('Next district →',()=>{i=(i+1)%qs.length;show()});next.disabled=true;button('Explore Kerala art forms',()=>quiz('Kerala Explorer','Identify the traditional art form.',[['A dance-drama with colourful makeup and costumes',['Kathakali','Oppana','Thiruvathira'],'Kathakali','Kathakali tells stories through movement and expression.'],['A ceremonial art particularly associated with North Malabar',['Theyyam','Margamkali','Kolkali'],'Theyyam','Theyyam is a living ritual tradition in northern Kerala.'],['A traditional group dance associated with Muslim wedding celebrations',['Oppana','Kathakali','Theyyam'],'Oppana','Oppana is performed as part of wedding celebrations.']]));}show();}
const eco=()=>quiz('Eco Mission','Make choices that help our planet.',[['A leaking tap at school!',['Ignore it','Report and close it safely','Leave it running'],'Report and close it safely','Saving water prevents waste.'],['Banana peel after lunch?',['Compost bin','Road','Plastic recycling'],'Compost bin','Food scraps can be composted.'],['Clean used paper?',['Burn it','Reuse or recycle','Throw in river'],'Reuse or recycle','Reuse paper before recycling it.'],['You see rubbish near a pond.',['Tell an adult to organise safe cleanup','Push it into water','Leave more rubbish'],'Tell an adult to organise safe cleanup','Keep waterways clean and avoid unsafe waste.'],['Going to a nearby shop?',['Walk with an adult if safe','Always use a car','Leave lights on'],'Walk with an adult if safe','Safe walking can reduce fuel use.']]);
const detective=()=>quiz('English Detective','Find the correct sentence or word.',[['Yesterday I ___ to school.',['go','went','going'],'went','Use went for the past.'],['Choose the correct question.',['Where you are?','Where are you?','Where are you.'],'Where are you?','Questions end with ? and use correct word order.'],['She ___ two books.',['have','has','having'],'has','She takes has.'],['Choose correct spelling.',['because','becaus','becose'],'because','Because links a reason.'],['Choose the correct sentence.',['The birds is flying.','The birds are flying.','The birds am flying.'],'The birds are flying.','Plural subjects take are.']]);
const logic=()=>quiz('Logic Lab','Find the rule or decode the pattern.',[['2, 4, 8, 16, ?',['20','24','32'],'32','Double each number.'],['A=1, B=2, C=3. What is CAB?',['312','123','321'],'312','C=3, A=1, B=2.'],['I am even, greater than 10 and less than 14.',['11','12','13'],'12','Only 12 is even.'],['3, 6, 9, 12, ?',['14','15','18'],'15','Add 3 each time.'],['Which number does not belong? 4, 8, 12, 15, 16',['8','15','16'],'15','The other numbers are multiples of 4.']]);
function circuit(){start('Circuit Builder','Build a complete circuit with a battery, bulb, connecting wires and a closed switch.');let selected=new Set();const parts=['Battery','Bulb','Wire A','Wire B','Wire C','Switch'];let closed=false;const circuitView=el('div',undefined,'dl-circuit');area.append(circuitView);let r=row();function draw(){let on=parts.every(x=>selected.has(x))&&closed;const symbols=[['Battery','🔋'],['Wire A','━━'],['Bulb',on?'💡':'⚪'],['Wire B','━━'],['Switch',closed?'━':'╱'],['Wire C','━━']];circuitView.replaceChildren();symbols.forEach(([name,icon])=>{let tile=el('div',selected.has(name)?icon:'·','dl-circuit-part');tile.append(el('small',name));circuitView.append(tile);});circuitView.classList.toggle('dl-powered',on);say(on?'💡 The bulb lights up! The loop is closed.':'A complete conducting loop is needed.');}
 parts.forEach(p=>{let b=button(p,()=>{if(selected.has(p))selected.delete(p);else selected.add(p);b.setAttribute('aria-pressed',String(selected.has(p)));draw();},r);b.setAttribute('aria-pressed','false');});let sw=button('Close switch',()=>{closed=!closed;sw.textContent=closed?'Open switch':'Close switch';draw();});button('Reset',circuit);draw();}
function geometry(){const qs=[[4,3],[5,2],[6,4],[3,3]];let i=0;function show(){const [w,h]=qs[i];start('Geometry Studio','Count the unit squares and find area and perimeter.');visual(w+' cm × '+h+' cm');let grid=el('div',undefined,'dl-geometry');grid.style.gridTemplateColumns='repeat('+w+',1fr)';grid.style.width='min(100%, '+w*42+'px)';grid.setAttribute('aria-label',w+' columns and '+h+' rows of unit squares');for(let j=0;j<w*h;j++)grid.append(el('span','1'));area.append(grid);let ar=numberInput('Area (cm²)'),pe=numberInput('Perimeter (cm)');button('Check',()=>{if(ar.value!==''&&pe.value!==''&&Number(ar.value)===w*h&&Number(pe.value)===2*(w+h)){say('⭐ Area and perimeter are correct!');next.disabled=false;}else say('Area = length × width. Perimeter = 2 × (length + width).');});let next=button('Next shape →',()=>{i=(i+1)%qs.length;show()});next.disabled=true;}show();}
function code(){
 const levels=[{n:4,start:12,end:3,blocks:[5,9,10]},{n:5,start:20,end:4,blocks:[6,11,16,18,13]},{n:4,start:15,end:0,blocks:[5,6,9]}];let i=0;
 const dirs={'↑':[-1,0],'↓':[1,0],'←':[0,-1],'→':[0,1]};
 const labels={'↑':'Up / മുകളിലേക്ക്','↓':'Down / താഴേക്ക്','←':'Left / ഇടത്തേക്ക്','→':'Right / വലത്തേക്ക്'};
 function show(){
  const {n,start:from,end,blocks}=levels[i];start('Code Quest','അമ്പടയാളം അമർത്തൂ. ഓരോ അമർത്തലിലും റോബോട്ട് ഒരു കളം നീങ്ങും. പതാകയിലെത്തിക്കൂ! Tap an arrow to move one square towards the flag.');
  const currentArea=area;let commands=[],pos=from,history=[from],replaying=false,won=false;
  const step=(p,d)=>{const [dr,dc]=dirs[d],rr=Math.floor(p/n)+dr,cc=p%n+dc,v=rr*n+cc;return rr<0||rr>=n||cc<0||cc>=n||blocks.includes(v)?null:v;};
  function route(p){let q=[[p,[]]],seen=new Set([p]);for(let k=0;k<q.length;k++){let [v,path]=q[k];if(v===end)return path;for(let d of Object.keys(dirs)){let z=step(v,d);if(z!==null&&!seen.has(z)){seen.add(z);q.push([z,[...path,d]]);}}}return [];}
  visual('Level '+(i+1)+' / '+levels.length+' · Shortest route: '+route(from).length+' steps');
  const grid=el('div',undefined,'dl-code');grid.style.gridTemplateColumns='repeat('+n+',1fr)';area.append(grid);
  const guidance=el('p','','dl-code-hint');area.append(guidance);
  const list=visual('Steps: 0');
  const pad=el('div',undefined,'dl-arrow-pad');area.append(pad);
  let arrows=[];
  function draw(){grid.replaceChildren();for(let j=0;j<n*n;j++){let tile=el('div',j===pos?'🤖':j===end?'🏁':blocks.includes(j)?'🧱':'·','dl-code-cell');if(j===pos)tile.classList.add('dl-robot-cell');grid.append(tile);}
    list.textContent='Steps: '+commands.length+' · '+(commands.join(' ')||'—');
    const remaining=route(pos);guidance.textContent=pos===end?'🏁 Goal reached!':remaining.length?'💡 Next suggested arrow: '+remaining[0]+' · '+labels[remaining[0]]+' · '+remaining.length+' steps left':'No clear route. Undo to continue.';
    arrows.forEach(b=>b.disabled=replaying||won);
  }
  function move(d){if(replaying||won)return;let v=step(pos,d);if(v===null){say('🚧 Blocked! Try the suggested arrow. / മറ്റൊരു ദിശ തിരഞ്ഞെടുക്കൂ.');return;}
    pos=v;commands.push(d);history.push(v);won=pos===end;next.disabled=!won;draw();if(won)say('🏆 You reached the flag in '+commands.length+' steps!');else say('Keep going! / തുടരൂ!');
  }
  for(const d of ['↑','←','↓','→']){let b=button(d,()=>move(d),pad,'dl-button dl-arrow');b.setAttribute('aria-label',labels[d]);b.dataset.direction=d;arrows.push(b);}
  const controls=row();button('Undo / പിന്നോട്ട്',()=>{if(replaying||!commands.length)return;commands.pop();history.pop();pos=history[history.length-1];won=false;next.disabled=true;draw();say('One step undone.');},controls);
  button('Reset / വീണ്ടും',()=>{if(!replaying)show()},controls);
  button('▶ Replay program',()=>{if(replaying||!commands.length)return;replaying=true;let frames=[...history],k=0;function frame(){if(!currentArea.isConnected)return;pos=frames[k++];draw();if(k<frames.length)setTimeout(frame,350);else{replaying=false;draw();say('Replay finished. / പ്രോഗ്രാം പൂർത്തിയായി.');}}frame();},controls);
  const next=button('Next level →',()=>{if(!replaying){i=(i+1)%levels.length;show();}});next.disabled=true;draw();
 }show();
}
const science=()=>quiz('Science Detective','Use the evidence to choose the best explanation.',[['A wet cloth dried faster in sunshine than shade.',['Heat speeds evaporation','Cloth became heavier','Water froze'],'Heat speeds evaporation','Warmth can speed up evaporation.'],['A magnet picks up an iron nail, not a wooden stick.',['Iron is attracted to magnets','All solids are magnetic','Wood melts'],'Iron is attracted to magnets','Many iron objects are magnetic.'],['Ice melts in a warm room.',['It gains heat','It loses all mass','It becomes salt'],'It gains heat','Heat changes ice from solid to liquid.'],['Two identical plants: one gets light, the other is in darkness. Which test is fair?',['Give both same water and soil','Give only one water','Use different plants and soils'],'Give both same water and soil','Change one variable at a time.'],['A shadow moves during the day.',['The Sun appears to move across the sky','The object changes colour','The shadow has its own light'],'The Sun appears to move across the sky','Earth’s rotation changes the Sun’s apparent position.']]);
const malayalamWords={
 1:[['🌳 മരം: അക്ഷരങ്ങൾ ചേർക്കൂ',['മ','രം']],['🏠 വീട്',['വീ','ട്']],['🐟 മീൻ',['മീ','ൻ']],['🥭 മാങ്ങ',['മാ','ങ്ങ']]],
 2:[['🌼 Flower',['പൂ','വ്']],['☁️ Cloud',['മേ','ഘം']],['🌧 Rain',['മ','ഴ']],['🦋 Butterfly',['ചി','ത്ര','ശ','ല','ഭം']]],
 3:[['ഞാൻ ദിവസവും സ്കൂളിൽ പോകുന്നു.',['ഞാൻ','ദിവസവും','സ്കൂളിൽ','പോകുന്നു.']],['പക്ഷി ആകാശത്ത് പറക്കുന്നു.',['പക്ഷി','ആകാശത്ത്','പറക്കുന്നു.']],['കുട്ടികൾ പൂന്തോട്ടത്തിൽ കളിക്കുന്നു.',['കുട്ടികൾ','പൂന്തോട്ടത്തിൽ','കളിക്കുന്നു.']]],
 4:[['അമ്മ മുറ്റത്ത് ചെടി നട്ടു.',['അമ്മ','മുറ്റത്ത്','ചെടി','നട്ടു.']],['നാം ജലം പാഴാക്കരുത്.',['നാം','ജലം','പാഴാക്കരുത്.']],['ഗ്രന്ഥശാലയിൽ ധാരാളം പുസ്തകങ്ങളുണ്ട്.',['ഗ്രന്ഥശാലയിൽ','ധാരാളം','പുസ്തകങ്ങളുണ്ട്.']]],
 5:[['മഴ പെയ്തപ്പോൾ കുട്ടികൾ കുട വിരിച്ചു.',['മഴ','പെയ്തപ്പോൾ','കുട്ടികൾ','കുട','വിരിച്ചു.']],['പരിസ്ഥിതി സംരക്ഷണം എല്ലാവരുടെയും ഉത്തരവാദിത്തമാണ്.',['പരിസ്ഥിതി','സംരക്ഷണം','എല്ലാവരുടെയും','ഉത്തരവാദിത്തമാണ്.']],['വായന മനുഷ്യന്റെ അറിവ് വികസിപ്പിക്കുന്നു.',['വായന','മനുഷ്യന്റെ','അറിവ്','വികസിപ്പിക്കുന്നു.']]]};
const malayalamMeaning={
 1:[['🍌 ഇത് എന്ത്?',['പഴം','മരം','പൂവ്'],'പഴം','പഴം ഭക്ഷണമാണ്.'],['🐘 ഇത് എന്ത്?',['ആന','പൂച്ച','മീൻ'],'ആന','ആന ഒരു വലിയ മൃഗമാണ്.'],['☀️ എന്താണ് പ്രകാശിക്കുന്നത്?',['സൂര്യൻ','മഴ','കുട'],'സൂര്യൻ','സൂര്യൻ പ്രകാശം നൽകുന്നു.']],
 2:[['വലിയ എന്ന വാക്കിന്റെ വിപരീതം?',['ചെറിയ','ഉയർന്ന','നല്ല'],'ചെറിയ','വലിയ × ചെറിയ'],['രാത്രിയുടെ വിപരീതം?',['പകൽ','ഇരുട്ട്','മഴ'],'പകൽ','രാത്രി × പകൽ'],['തണുപ്പ് എന്നതിന്റെ വിപരീതം?',['ചൂട്','മഴ','വെള്ളം'],'ചൂട്','തണുപ്പ് × ചൂട്']],
 3:[['മരം എന്ന വാക്കിന്റെ ബഹുവചനം?',['മരങ്ങൾ','മരത്തിൽ','മരത്തിന്'],'മരങ്ങൾ','ഒന്നിലധികം മരങ്ങൾ.'],['സന്തോഷം എന്ന വാക്കിന്റെ വിപരീതം?',['ദുഃഖം','ആനന്ദം','ചിരി'],'ദുഃഖം','സന്തോഷം × ദുഃഖം'],['പുഴ എന്നതിന് സമാനമായ പദം?',['നദി','മല','കടൽ'],'നദി','പുഴ = നദി']],
 4:[['മീനു രാവിലെ ഒരു വിത്ത് നട്ടു. ദിവസവും വെള്ളം നൽകി. ഒരു ദിവസം മുള പൊട്ടി. മീനു എന്തു ചെയ്തു?',['വിത്ത് നട്ടു','പൂവ് പറിച്ചു','മരം മുറിച്ചു'],'വിത്ത് നട്ടു','ആദ്യ വാക്യത്തിൽ ഉത്തരം കാണാം.'],['മീനു ചെടിക്ക് ദിവസവും എന്ത് നൽകി?',['വെള്ളം','മണ്ണ് മാത്രം','കല്ല്'],'വെള്ളം','രണ്ടാം വാക്യം വായിക്കൂ.'],['വിത്തിൽ നിന്ന് എന്താണ് ഉണ്ടായത്?',['മുള','പാറ','മഴ'],'മുള','അവസാന വാക്യത്തിൽ ഉത്തരം കാണാം.']],
 5:[['അനു കുഴൽ തുറന്നുകിടക്കുന്നത് കണ്ടു. അവൾ അത് അടച്ചു. ഇതിലൂടെ അനു എന്ത് സംരക്ഷിച്ചു?',['ജലം','വൈദ്യുതി','പുസ്തകം'],'ജലം','കുഴൽ അടച്ചതിലൂടെ ജലം പാഴായില്ല.'],['അനുവിന്റെ പ്രവൃത്തി എന്താണ് സൂചിപ്പിക്കുന്നത്?',['ഉത്തരവാദിത്തബോധം','അശ്രദ്ധ','അലസത'],'ഉത്തരവാദിത്തബോധം','അവൾ പ്രശ്നം തിരിച്ചറിഞ്ഞ് പരിഹരിച്ചു.'],['ജലസംരക്ഷണത്തിന് സഹായിക്കുന്ന മറ്റൊരു പ്രവൃത്തി?',['മഴവെള്ളം ശേഖരിക്കൽ','കുഴൽ തുറന്നിടൽ','പുഴയിൽ മാലിന്യം തള്ളൽ'],'മഴവെള്ളം ശേഖരിക്കൽ','മഴവെള്ളം ഭാവിയിലെ ഉപയോഗത്തിനായി സൂക്ഷിക്കാം.']]};
function malayalamBuild(){order('വാക്കും വാക്യവും','അക്ഷരങ്ങളോ വാക്കുകളോ ശരിയായ ക്രമത്തിൽ അമർത്തി ചേർക്കൂ.',malayalamWords[grade]);}
function malayalamRead(){quiz('വായിച്ചു കണ്ടെത്താം','ചോദ്യവും ഉത്തരങ്ങളും വായിച്ച് ശരിയായ ഉത്തരം തിരഞ്ഞെടുക്കൂ.',malayalamMeaning[grade]);}
const sets={
1:[['അക്ഷരമുറ്റം',letter],['Listen & Find',listen],['Shape Factory',shapes],['Pattern Train',patterns]],
2:[['Clock Master',clock],['Word Factory',words],['Memory Match',memory],['Number Ladder',ladder]],
3:[['Little Shopkeeper',()=>shop(false)],['Story Sequencer',story],['Multiplication Maze',multiplication],['Habitat Explorer',habitat]],
4:[['Fraction Lab',fraction],['Kerala Explorer',kerala],['Eco Mission',eco],['English Detective',detective],['Logic Lab',logic]],
5:[['Circuit Builder',circuit],['Budget Challenge',()=>shop(true)],['Geometry Studio',geometry],['Code Quest',code],['Science Detective',science]]};
if(standaloneCodeQuest){code();return;}
const title=el('p','✨ New Activities Unlocked','dl-unlocked-heading'); title.id='new-activities';tabs.before(title);
sets[grade].push(['വാക്കും വാക്യവും',malayalamBuild],['വായിച്ചു കണ്ടെത്താം',malayalamRead]);
sets[grade].forEach(([label,fn])=>{const b=el('button',label,'dl-new-tab');b.type='button';b.setAttribute('aria-pressed','false');b.onclick=()=>{if(label==='Code Quest'){location.assign('code-quest.html');return;}tabs.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));if('speechSynthesis' in window)window.speechSynthesis.cancel();fn();};tabs.append(b);});
})();

