/* teachers.js
   Admin: Teachers tab (find, add, subjects, salary due list, attendance). */
/* ADMIN: teachers */
P.adminTeachers=async()=>{
 TL=await Q(S.from('teachers').select('*').order('name'))||[];
 $('m').innerHTML='<h2>Find teacher</h2>'+I('tq','Search by teacher ID or name')+'<div id="tl"></div><h2>Add / edit teacher</h2>'+I('ti','Teacher ID (blank = new)')+I('tn','Name')+I('te','Login email','email')+I('tp','Phone')+I('tf','Monthly salary','number')+B('Save teacher','saveTea()')
 +DL()+'<h2>Assign subject</h2>'+LI('ai','Teacher ID or name','dt')+I('as','Subject')+B('Assign subject','assign()')
 +'<h2>Teacher salary</h2>'+I('sm','Month (e.g. 2026-12)')+B('Show salary due list','salDue()')+'<div id="sd"></div>'
 +'<h2>Teacher attendance</h2>'+LI('di','Teacher ID or name','dt')+I('dd','Date','date')+'<select id="ds"><option>Present</option><option>Absent</option></select>'+B('Save teacher attendance','saveAtt()');
 $('tq').oninput=listTea;listTea()};
function listTea(){const q=V('tq').toLowerCase();$('tl').innerHTML=T(['ID','Name',''],TL.filter(x=>(x.id+x.name).toLowerCase().includes(q)).map(x=>[E(x.id),E(x.name),`<button class="s" onclick="openTea('${E(x.id)}')">Open</button><button class="s" onclick="editTea('${E(x.id)}')">Edit</button>`]))}
function openTea(id){
 $('m').innerHTML='<div class="sb">'+['Details','Salary','Attendance'].map(s=>`<button class="s" onclick="sec(TEC,'${s}',TL.find(x=>x.id=='${id}'),'sc')">${s}</button>`).join('')+'</div><div id="sc"></div>'+B('Back','P.adminTeachers()');
 sec(TEC,'Details',TL.find(x=>x.id==id),'sc')}
function editTea(id){const x=TL.find(y=>y.id==id),f={ti:x.id,tn:x.name,te:x.email,tp:x.phone,tf:x.monthly_salary};for(const k in f)$(k).value=f[k]??'';$('ti').scrollIntoView()}
async function saveTea(){
 const id=V('ti')||'T'+Date.now().toString(36).slice(-6).toUpperCase();
 const r=await Q(S.from('teachers').upsert({id,name:V('tn'),email:V('te').toLowerCase()||null,phone:V('tp'),monthly_salary:N('tf')}));
 if(r){alert('Saved. Teacher ID: '+id);P.adminTeachers()}}
const tchr=i=>{const t=pk(TL,V(i));if(!t)alert('Choose a teacher from the list (ID or name)');return t};
async function assign(){const t=tchr('ai');if(!t||!V('as'))return;if(await Q(S.from('teacher_subjects').insert({teacher_id:t.id,class:'',subject:V('as')})))alert('Assigned to '+t.name)}
async function salDue(){
 const m=V('sm');if(!m)return alert('Enter the month');
 if(!TL.length)TL=await Q(S.from('teachers').select('*').order('name'))||[];
 const p=await Q(S.from('salaries').select('*').eq('month',m))||[];
 SDM=m;SD=TL.map(t=>{const paid=p.filter(x=>x.teacher_id==t.id).reduce((a,x)=>a+ +x.amount,0);return{t,paid,due:t.monthly_salary-paid}});
 $('sd').innerHTML=T(['Teacher','Salary','Paid','Due',''],SD.map((x,i)=>[E(x.t.name)+'<br><small>'+E(x.t.id)+'</small>',x.t.monthly_salary,x.paid,x.due,`<button class="s" onclick="salPay(${i})">Pay</button><button class="s" onclick="salMsg(${i},'w')">WhatsApp</button><button class="s" onclick="salMsg(${i},'s')">SMS</button>`]))}
async function salPay(i){
 const x=SD[i],a=Number(prompt('Salary paid now',Math.max(x.due,0)));
 if(!a)return;
 const d=today(),rec='S'+Date.now().toString().slice(-8);
 if(!await Q(S.from('salaries').insert({teacher_id:x.t.id,month:SDM,amount:a,paid_on:d})))return;
 const o={title:'SALARY RECEIPT',rcpt:rec,date:d,amt:a,who:'Received by (teacher)',rows:[['Teacher',E(x.t.name)+' ('+E(x.t.id)+')'],['Month',E(SDM)],['Monthly salary',x.t.monthly_salary],['Paid now',a],['Total paid this month',x.paid+a],['Balance due',x.due-a]]};
 await salDue();printBox(twin(o,'Teacher','School'))}
function salMsg(i,k){const x=SD[i];sendTo(x.t.phone,`Dear ${x.t.name}, ${SCH}. Salary for ${SDM}: Rs ${x.t.monthly_salary}, paid Rs ${x.paid}, balance due Rs ${x.due}. Thank you.`,k)}
async function saveAtt(){
 const t=tchr('di');if(!t)return;
 await Q(S.from('teacher_attendance').delete().eq('teacher_id',t.id).eq('att_date',V('dd')));
 if(await Q(S.from('teacher_attendance').insert({teacher_id:t.id,att_date:V('dd'),status:$('ds').value})))alert('Saved for '+t.name)}
