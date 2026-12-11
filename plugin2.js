async function delRes(id){
 if(me.role!='admin')return alert('Only admin can delete results');
 const x=RL.find(r=>r.id==id);
 if(!x)return;
 if(!confirm('Delete this result ('+x.subject+', '+x.marks+'/'+x.full_marks+')? This cannot be undone.'))return;
 const r=await S.from('results').delete().eq('id',id).select();
 if(r.error)return alert(r.error.message);
 if(!r.data.length)return alert('Not deleted. Database permission is missing.');
 resultForm();
}

listRes=function(){
 const q=V('rq').toLowerCase(),nm=id=>STU.find(s=>s.id==id)?.name||'';
 $('rl').innerHTML=T(['Student','Class','Exam','Subject','Marks',''],RL.filter(x=>
 (x.student_id+' '+nm(x.student_id)).toLowerCase().includes(q)).map(x=>{
  let b='';
  if(me.role=='admin'||x.uploaded_by==me.row?.id)b+='<button class="s" onclick="editRes('+x.id+')">Edit</button>';
  if(me.role=='admin')b+='<button class="s" style="background:#9b1c1c" onclick="delRes('+x.id+')">Delete</button>';
  return[E(nm(x.student_id))+'<br><small>'+E(x.student_id)+'</small>',E(x.class),E(x.exam),E(x.subject),x.marks+'/'+x.full_marks,b];
 }));
};
