/* view.js
   Pages students and teachers see: details, guardian, fees, result, salary, attendance. */
/* STUDENT sections: details, guardian, fees, result */
const SEC={
 Details:async r=>`<div class="card"><b>${E(r.name)}</b><br>ID: ${E(r.id)} | Class ${E(r.class)} | Roll ${E(r.roll)}<br>Address: ${E(r.address)}<br>Phone: ${E(r.phone)}</div>`,
 Guardian:async r=>{const g=(await Q(S.from('guardians').select('*').eq('student_id',r.id)))?.[0]||{};return `<div class="card"><b>${E(g.name)}</b><br>Phone: ${E(g.phone)}<br>Address: ${E(g.address)}</div>`},
 Fees:async r=>{const f=await Q(S.from('fees').select('*').eq('student_id',r.id).order('month'))||[];return T(['Month','Due','Paid','Balance','Receipt'],f.map(x=>[E(x.month),x.amount_due,x.received,x.amount_due-x.received,E(x.receipt_no)]))},
 Result:async r=>{const f=await Q(S.from('results').select('*').eq('student_id',r.id).order('exam'))||[];return T(['Exam','Subject','Marks','Out of'],f.map(x=>[E(x.exam),E(x.subject),x.marks,x.full_marks]))}
};
/* TEACHER sections: details, salary, attendance */
const TEC={
 Details:async r=>{const c=await Q(S.from('teacher_subjects').select('*').eq('teacher_id',r.id))||[];return `<div class="card"><b>${E(r.name)}</b><br>ID: ${E(r.id)} | Phone: ${E(r.phone)}</div><h2>Subjects</h2>`+T(['Subject'],[...new Set(c.map(x=>x.subject))].map(x=>[E(x)]))},
 Salary:async r=>{const a=await Q(S.from('salaries').select('*').eq('teacher_id',r.id).order('month'))||[];const g={};a.forEach(x=>{const o=g[x.month]=g[x.month]||{p:0,d:''};o.p+=+x.amount;o.d=x.paid_on});return `<div class="card">Monthly salary: ${r.monthly_salary}</div>`+T(['Month','Salary','Paid','Due','Last paid on'],Object.keys(g).map(m=>[E(m),r.monthly_salary,g[m].p,r.monthly_salary-g[m].p,E(g[m].d)]))},
 Attendance:async r=>{const b=await Q(S.from('teacher_attendance').select('*').eq('teacher_id',r.id).order('att_date',{ascending:false}).limit(31))||[];return T(['Date','Status'],b.map(x=>[E(x.att_date),E(x.status)]))}
};
async function sec(map,s,r,t){$(t).innerHTML='Loading...';$(t).innerHTML=await map[s](r)}
['Details','Guardian','Fees','Result'].forEach(s=>P['student'+s]=()=>sec(SEC,s,me.row,'m'));
['Details','Salary','Attendance'].forEach(s=>P['teacher'+s]=()=>sec(TEC,s,me.row,'m'));
P.teacherStudents=async()=>{
 await loadStu();
 $('m').innerHTML='<h2>Students</h2>'+I('tq','Search by student ID or name')+'<div id="tl"></div>';
 const r=()=>{const q=V('tq').toLowerCase();$('tl').innerHTML=T(['ID','Name','Class','Roll'],STU.filter(x=>(x.id+' '+x.name).toLowerCase().includes(q)).map(x=>[E(x.id),E(x.name),E(x.class),E(x.roll)]))};
 $('tq').oninput=r;r()};
