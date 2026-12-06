/* home.js
   Home tab after sign in: routines list and the Result sheet. */
/* HOME after sign in: routines and annual result sheet */
P.Home=async()=>{
 const r=await Q(S.from('routines').select('*').order('created_at',{ascending:false}))||[];
 $('m').innerHTML='<h2>Routines</h2>'+(r.map(x=>`<div class="card">${E(x.kind)}: <a href="${S.storage.from('routines').getPublicUrl(x.path).data.publicUrl}" target="_blank">${E(x.title)}</a></div>`).join('')||'<p>No routine yet.</p>')+'<h2>Result sheet</h2>'+I('ac','Class')+I('ae','Exam name')+B('Generate','annual()')+'<div id="ao"></div>'};
async function annual(){
 const c=V('ac'),e=V('ae');
 if(!c||!e)return alert('Enter the class and the exam name');
 const[r,n]=await Promise.all([Q(S.from('results').select('*').eq('class',c).eq('exam',e)),Q(S.from('student_names').select('*'))]);
 if(!r)return;
 const nm={};(n||[]).forEach(x=>nm[x.student_id]=x);
 const m={};r.forEach(x=>{const o=m[x.student_id]=m[x.student_id]||{g:0,f:0};o.g+=+x.marks;o.f+=+x.full_marks});
 const rows=Object.keys(m).map(id=>({id,g:m[id].g,f:m[id].f,p:m[id].f?m[id].g*100/m[id].f:0})).sort((a,b)=>b.p-a.p);
 LP=`<h3 style="text-align:center">${SCH}</h3><p style="text-align:center">P.G.M.M | Estd. 2024 | Class ${E(c)} | ${E(e)} | Result sheet</p>`+T(['Rank','Student ID','Name','Roll','Total','Out of','%'],rows.map((x,i)=>[i+1,E(x.id),E(nm[x.id]?.name||''),E(nm[x.id]?.roll||''),x.g,x.f,x.p.toFixed(1)]));
 $('ao').innerHTML=(rows.length?LP+B('Print / Save PDF','printBox(LP)'):'<p>No results found for this class and exam.</p>')}
