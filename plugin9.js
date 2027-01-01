/* plugin9.js - Admin: upload photos and videos to the public website */
const GS={education:'Education',teachers:'Teachers',food:'Food menu',water:'Purified water',cctv:'CCTV security',sports:'Physical education & karate',art:'Art & prizes'};
async function galleryForm(){
 const l=await Q(S.from('gallery').select('*').order('id',{ascending:false}))||[];
 $('m').innerHTML='<h2>Website gallery</h2><select id="gs">'+Object.keys(GS).map(k=>`<option value="${k}">${E(GS[k])}</option>`).join('')+'</select>'
 +I('gt','Title (e.g. Art competition 2027)')+I('gd','Details (e.g. 1st prize: name)')
 +'<input id="gf" type="file" accept="image/*,video/*">'+I('gy','Or paste a YouTube or Facebook link')+B('Upload','galleryUp()')
 +l.map(x=>`<div class="card">${E(GS[x.section])}: ${E(x.title)} <button class="s" onclick="galleryDel(${x.id})">Delete</button></div>`).join('')}
async function galleryUp(){
 const f=$('gf').files[0],y=V('gy').match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/),fb=V('gy').match(/https:\/\/(?:www\.|m\.|web\.)?(?:facebook\.com|fb\.watch)\/\S+/);
 if(V('gy')&&!y&&!fb)return alert('This link is not a YouTube or Facebook link');
 let kind,url,path=null;
 if(y){kind='youtube';url=y[1]}
 else if(fb){kind='facebook';url=fb[0]}
 else{
  if(!f)return alert('Choose a photo or video, or paste a YouTube or Facebook link');
  if(f.size>50*1024*1024)return alert('File must be under 50 MB. Use YouTube for long videos.');
  path=Date.now()+'-'+f.name.replace(/[^\w.]/g,'_');
  const u=await S.storage.from('gallery').upload(path,f,{contentType:f.type});
  if(u.error)return alert(u.error.message);
  kind=f.type.startsWith('video')?'video':'image';
  url=S.storage.from('gallery').getPublicUrl(path).data.publicUrl}
 if(await Q(S.from('gallery').insert({section:$('gs').value,title:V('gt'),details:V('gd'),kind,url,path}))){alert('Uploaded');galleryForm()}}
async function galleryDel(id){
 if(!confirm('Delete this item?'))return;
 const r=await Q(S.from('gallery').delete().eq('id',id).select());
 if(r&&r[0]?.path)await S.storage.from('gallery').remove([r[0].path]);
 galleryForm()}
addFeature({title:'Gallery',roles:['admin'],render:galleryForm});
