/* fees.js
   Admin: Fees tab (ledger, pay and print receipt, monthly fees, due list and messages). */
/* ADMIN: fees */
P.adminFees=async()=>{
 await loadStu();
 $('m').innerHTML=DL()+'<h2>Student fee ledger</h2>'+LI('fi','Student ID or name','dl')+B('Open ledger','ledger()')+'<div id="fo"></div><h2>Create a month for all students</h2>'+I('fm','Month (e.g. 2026-12)')+B('Create fees for all students','allFees()')+'<h2>Fee due list</h2>'+B('Show students with fee due','dueList()')+'<div id="du"></div>'};
async function ledger(){
 const st=pk(STU,V('fi'));
 if(!st)return alert('Choose a student from the list (ID or name)');
 FS=(await Q(S.from('students').select('*').eq('id',st.id)))?.[0];
 if(!FS)return alert('Student not found');
 FR=await Q(S.from('fees').select('*').eq('student_id',FS.id).order('month'))||[];
 $('fo').innerHTML=`<div class="card"><b>${E(FS.name)}</b> | Class ${E(FS.class)} | Monthly fee ${FS.monthly_fee}</div>`
 +T(['Month','Due','Paid','Balance',''],FR.map((x,i)=>[E(x.month),x.amount_due,x.received,x.amount_due-x.received,`<button class="s" onclick="pay(${i})">Pay</button>`]))
 +'<h2>Add / edit a month</h2>'+I('xm','Month')+I('xd','Amount due','number')+I('xr','Amount received','number')+B('Save month','saveFee()')}
async function saveFee(){await Q(S.from('fees').upsert({student_id:FS.id,month:V('xm'),amount_due:N('xd'),received:N('xr')},{onConflict:'student_id,month'}));ledger()}
async function pay(i){
 const x=FR[i],a=Number(prompt('Amount received now',x.amount_due-x.received));
 if(!a)return;
 const rec='R'+Date.now().toString().slice(-8),d=today();
 if(!await Q(S.from('fees').update({received:+x.received+a,receipt_no:rec,paid_on:d}).eq('id',x.id)))return;
 const o={title:'FEE RECEIPT',rcpt:rec,date:d,amt:a,who:'Received by',rows:[['Student',E(FS.name)+' ('+E(FS.id)+')'],['Class',E(FS.class)],['Month',E(x.month)],['Fee for the month',x.amount_due],['Paid now',a],['Total paid',+x.received+a],['Balance due',x.amount_due-x.received-a]]};
 await ledger();printBox(twin(o,'Guardian','School'))}
async function allFees(){
 const m=V('fm');if(!m)return;
 const s=await Q(S.from('students').select('id,monthly_fee'));
 if(s&&await Q(S.from('fees').upsert(s.map(x=>({student_id:x.id,month:m,amount_due:x.monthly_fee,received:0})),{onConflict:'student_id,month',ignoreDuplicates:true})))alert('Fees created for '+s.length+' students')}

async function dueList(){
 await loadStu();
 const[f,g]=await Promise.all([Q(S.from('fees').select('*')),Q(S.from('guardians').select('*'))]);
 if(!f)return;
 const gm={};(g||[]).forEach(x=>gm[x.student_id]=x);
 const d={};
 f.forEach(x=>{const b=x.amount_due-x.received;if(b>0){const o=d[x.student_id]=d[x.student_id]||{t:0,m:[]};o.t+=b;o.m.push(x.month)}});
 DUE=Object.keys(d).map(id=>({st:STU.find(s=>s.id==id)||{id,name:id},g:gm[id]||{},t:d[id].t,m:d[id].m}));
 $('du').innerHTML=DUE.length?T(['Student','Due','Send to guardian'],DUE.map((x,i)=>[E(x.st.name)+'<br><small>'+E(x.st.id)+'</small>',x.t,`<button class="s" onclick="sendDue(${i},'w')">WhatsApp</button><button class="s" onclick="sendDue(${i},'s')">SMS</button>`])):'<p>No fee due.</p>'}
function sendDue(i,k){
 const x=DUE[i];
 sendTo(x.g.phone,`Dear ${x.g.name||'Guardian'}, this is ${SCH}. Fee due for ${x.st.name} (ID ${x.st.id}): Rs ${x.t} for ${x.m.join(', ')}. Kindly pay at the earliest. Thank you.`,k)}
