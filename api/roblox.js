module.exports=async(req,res)=>{
const u=String(req.query.u||'').trim();
if(!/^[A-Za-z0-9_]{3,20}$/.test(u))return res.status(400).json({error:'username'});
const J=async(p,o)=>{for(const d of['roblox.com','roproxy.com']){try{const r=await fetch('https://'+p.replace('{h}',d),o);if(r.ok)return await r.json()}catch(e){}}return null};
const a=await J('users.{h}/v1/usernames/users',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({usernames:[u],excludeBannedUsers:false})}),f=a&&a.data&&a.data[0];
if(!f)return res.status(404).json({error:'not_found'});
const[p,hs,fb]=await Promise.all([J('users.{h}/v1/users/'+f.id),J('thumbnails.{h}/v1/users/avatar-headshot?userIds='+f.id+'&size=150x150&format=Png'),J('thumbnails.{h}/v1/users/avatar?userIds='+f.id+'&size=420x420&format=Png')]);
const g=x=>x&&x.data&&x.data[0]&&x.data[0].imageUrl||'';
res.setHeader('Cache-Control',req.query.nc?'no-store':'s-maxage=300, stale-while-revalidate=3600');
res.status(200).json({id:f.id,name:f.name,displayName:f.displayName,created:p&&p.created||'',description:p&&p.description||'',headshot:g(hs),avatar:g(fb)})};

