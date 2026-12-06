/* students.js
   Admin: Students tab (find, add, edit, open). */
/* ADMIN: students */
P.adminStudents=async()=>{
 SL=await Q(S.from('students').select('*').order('class').order('roll'))||[];
 $('m').innerHTML='<h2>Find student</h2>'+I('sq','Search by student ID, name or class')+'<div id="sl"></div><h2>Add / edit student</h2>'+I('si','Student ID (blank = new)')+I('sn','Name')+I('se','Login email','email')+I('sc','Class')+I('sr','Roll')+I('sa','Address')+I('sp','Phone')+I('sf','Monthly fee','number')+'<h2>Guardian</h2>'+I('gn','Guardian name')+I('gp','Guardian phone')+I('ga','Guardian address')+B('Save student','saveStu()');
 $('sq').oninput=listStu;listStu()};
function listStu(){const q=V('sq').toLowerCase();$('sl').innerHTML=T(['ID','Name','Class',''],SL.filter(x=>(x.id+x.name+x.class).toLowerCase().includes(q)).map(x=>[E(x.id),E(x.name),E(x.class),`<button class="s" onclick="openStu('${E(x.id)}')">Open</button><button class="s" onclick="editStu('${E(x.id)}')">Edit</button>`]))}
function openStu(id){
 $('m').innerHTML='<div class="sb">'+['Details','Guardian','Fees','Result'].map(s=>`<button class="s" onclick="sec(SEC,'${s}',SL.find(x=>x.id=='${id}'),'sc')">${s}</button>`).join('')+'</div><div id="sc"></div>'+B('Back','P.adminStudents()');
 sec(SEC,'Details',SL.find(x=>x.id==id),'sc')}
async function editStu(id){
 const x=SL.find(y=>y.id==id),g=(await Q(S.from('guardians').select('*').eq('student_id',id)))?.[0]||{};
 const f={si:x.id,sn:x.name,se:x.email,sc:x.class,sr:x.roll,sa:x.address,sp:x.phone,sf:x.monthly_fee,gn:g.name,gp:g.phone,ga:g.address};
 for(const k in f)$(k).value=f[k]??'';$('si').scrollIntoView()}
async function saveStu(){
 const id=V('si')||'S'+Date.now().toString(36).slice(-6).toUpperCase();
 const s=await Q(S.from('students').upsert({id,name:V('sn'),email:V('se').toLowerCase()||null,class:V('sc'),roll:V('sr'),address:V('sa'),phone:V('sp'),monthly_fee:N('sf')}));
 if(!s)return;
 await Q(S.from('guardians').upsert({student_id:id,name:V('gn'),phone:V('gp'),address:V('ga')}));
 STU=[];alert('Saved. Student ID: '+id);P.adminStudents()}
