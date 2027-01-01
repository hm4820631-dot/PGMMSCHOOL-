/* plugin1.js - Teacher photos and password reset */
const photoUrl=id=>S.storage.from('photos').getPublicUrl(id.toLowerCase()).data.publicUrl+'?v='+Date.now();

async function teacherPhotos(){
 const list=await Q(S.rpc('teacher_cards'))||[];
 $('m').innerHTML='<h2>Teachers</h2>'+list.map(t=>{
  const edit=me.role=='admin'||(me.role=='teacher'&&me.row.id==t.id);
  return `<div class="card c"><img src="${photoUrl(t.id)}" alt="No photo" style="width:110px;height:110px;border-radius:50%;object-fit:cover"><br><b>${E(t.name)}</b><br>ID: ${E(t.id)}`
  +(edit?`<br><input type="file" accept="image/*" onchange="upPhoto('${E(t.id)}',this)">`:'')+'</div>'}).join('');
}
async function upPhoto(id,el){
 const f=el.files[0];if(!f)return;
 if(f.size>2*1024*1024)return alert('Photo must be smaller than 2 MB');
 const r=await S.storage.from('photos').upload(id.toLowerCase(),f,{upsert:true,contentType:f.type});
 if(r.error)return alert(r.error.message);
 alert('Photo saved');teacherPhotos()}
addFeature({title:'Photos',roles:['admin','teacher','student'],render:teacherPhotos});

async function resetForm(){
 const t=await Q(S.from('teachers').select('id,name').order('name'))||[];
 const s=await Q(S.from('students').select('id,name').order('name'))||[];
 const a=await Q(S.from('admins').select('email,is_main'))||[];
 const opt=(v,x)=>`<option value="${E(v)}">${E(x)}</option>`;
 const login=id=>id.toLowerCase()+'@pgmm.school';
 $('m').innerHTML='<h2>Reset password</h2><select id="pu">'
 +t.map(x=>opt(login(x.id),'Teacher: '+x.name+' (ID '+x.id+')')).join('')
 +s.map(x=>opt(login(x.id),'Student: '+x.name+' (ID '+x.id+')')).join('')
 +(me.main?a.filter(x=>!x.is_main).map(x=>opt(x.email,'Assistant admin: '+x.email)).join(''):'')
 +'</select>'+I('np','New password (min 6)')+B('Change password','doReset()')}
async function doReset(){
 if(V('np').length<6)return alert('Password must be at least 6 characters');
 if(!confirm('Change the password for this user?'))return;
 let email=$('pu').value;
 let r=await S.rpc('reset_password',{p_email:email,p_password:V('np')});
 if(r.error&&r.error.message.includes('No login exists')&&email.endsWith('@pgmm.school')){
  email=email.replace('@pgmm.school','@gmail.com');
  r=await S.rpc('reset_password',{p_email:email,p_password:V('np')});
 }
 if(r.error)return alert(r.error.message);
 alert('Password changed. Login email: '+email);$('np').value=''}
