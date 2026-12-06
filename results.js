/* results.js
   Result tab: upload, search and edit results (admin and teachers). */
/* RESULTS: admin and teacher upload */
async function resultForm(){
 await loadStu();RE=0;
 let sel;
 if(me.role=='teacher'){
  const s=await Q(S.from('teacher_subjects').select('subject').eq('teacher_id',me.row.id))||[];
  sel='<select id="rs">'+[...new Set(s.map(x=>x.subject))].map(x=>`<option>${E(x)}</option>`).join('')+'</select>'
 }else sel=I('rj','Subject');
 $('m').innerHTML='<h2>Upload result</h2>'+DL()+LI('ri','Student ID or name','dl')+sel+I('re','Exam name')+I('rm','Marks','number')+I('rf','Full marks','number')+'<div id="rb">'+B('Save result','saveRes()')+'</div><h2>Results</h2>'+I('rq','Search by student ID or name')+'<div id="rl"></div>';
 RL=await Q(S.from('results').select('*').order('id',{ascending:false}).limit(80))||[];
 $('rq').oninput=listRes;listRes()}
function listRes(){
 const q=V('rq').toLowerCase(),nm=id=>STU.find(s=>s.id==id)?.name||'';
 $('rl').innerHTML=T(['Student','Class','Exam','Subject','Marks',''],RL.filter(x=>(x.student_id+' '+nm(x.student_id)).toLowerCase().includes(q)).map(x=>[E(nm(x.student_id))+'<br><small>'+E(x.student_id)+'</small>',E(x.class),E(x.exam),E(x.subject),x.marks+'/'+x.full_marks,(me.role=='admin'||x.uploaded_by==me.row?.id)?`<button class="s" onclick="editRes(${x.id})">Edit</button>`:'']))}
function editRes(id){
 const x=RL.find(r=>r.id==id),st=STU.find(s=>s.id==x.student_id);RE=id;
 $('ri').value=x.student_id+' - '+(st?st.name:'');
 const sb=$('rs');
 if(sb){if(![...sb.options].some(o=>o.value==x.subject))sb.add(new Option(x.subject,x.subject));sb.value=x.subject}else $('rj').value=x.subject;
 $('re').value=x.exam;$('rm').value=x.marks;$('rf').value=x.full_marks;
 $('rb').innerHTML=B('Update result','saveRes()')+B('Cancel','resultForm()');scrollTo(0,0)}
P.adminResult=P.teacherResult=resultForm;
async function saveRes(){
 const st=pk(STU,V('ri'));
 if(!st)return alert('Choose a student from the list (ID or name)');
 const j=me.role=='teacher'?$('rs').value:V('rj');
 if(!j)return alert(me.role=='teacher'?'No subject assigned to you yet. Ask the admin to assign one.':'Enter the subject');
 const row={student_id:st.id,class:st.class,exam:V('re'),subject:j,marks:N('rm'),full_marks:N('rf')||100};
 const q=RE?S.from('results').update(row).eq('id',RE):S.from('results').insert({...row,uploaded_by:me.role=='teacher'?me.row.id:'admin'});
 if(await Q(q)){alert((RE?'Updated for ':'Saved for ')+st.name+' ('+st.id+')');resultForm()}}
