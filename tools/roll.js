window.__W=ms=>new Promise(r=>setTimeout(r,ms));
window.__frame=()=>{const fr=document.createElement('iframe');fr.style.cssText='width:1200px;height:800px;position:fixed;left:-5000px;top:0';document.body.appendChild(fr);return fr;};
window.__mk=async function(p,cost){const fr=__frame();const ld=()=>new Promise(r=>fr.onload=()=>r());fr.src='/admin/AddNewItem.asp';await ld();await __W(2500);
 const f=fr.contentDocument.AddItem;const set=(n,v)=>{const e=f.elements[n];e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));};
 set('ItemCat1ID','55');await __W(800);const id=f.elements['ItemID'].value;
 set('ItemName',p.name);set('ItemDesc',p.short);set('RegularPrice',String(p.price));set('costprice',String(cost));set('ItemDeliveryTime','9');set('warranty','120');set('InventoryAmount','999');set('ItemManufact','14');set('ItemDistro','MTI');set('ItemStatus','0');set('ERPID',id);
 const fi=[...f.elements].filter(e=>e.type=='file');const b=await (await fetch(__CDN+p.main)).blob();const dt=new DataTransfer();dt.items.add(new File([b],p.m+'.jpg',{type:'image/jpeg'}));fi[0].files=dt.files;
 const chk={id,status:f.elements['ItemStatus'].value,cat:f.elements['ItemCat1ID'].value};
 const btn=[...f.elements].filter(e=>e.type=='submit').find(b=>b.value.includes('לעריכה'));const p2=ld();btn.click();await p2;await __W(1500);chk.url=fr.contentWindow.location.href;fr.remove();chk.ident=(chk.url.match(/Ident=(\d+)/i)||[])[1];return chk;};
window.__desc=async function(ident,p){const fr=__frame();const ld=()=>new Promise(r=>fr.onload=()=>r());fr.src='/admin/EditItem_General.asp?Ident='+ident;await ld();
 let ed=null;for(let i=0;i<40&&!ed;i++){await __W(250);ed=fr.contentWindow.tinymce&&(fr.contentWindow.tinymce.get('ItemLongDesc')||fr.contentWindow.tinymce.editors[0]);}
 if(!ed){fr.remove();return 'no tinymce'}const d=fr.contentDocument;ed.setContent(p.long);d.querySelector('[name=ItemLongDesc]').value=ed.getContent();
 const btn=[...d.querySelectorAll('button[type=submit],input[type=submit]')].find(b=>(b.innerText||b.value).includes('עדכן נתונים'));const p2=ld();btn.click();await p2;await __W(800);const u=fr.contentWindow.location.href;fr.remove();return u.includes('final')?'ok':u;};
window.__img=async function(ident,file){const id=(await (await fetch('/admin/product_images.asp?service=add&itemident='+ident+'&image_type=1')).text()).trim();
 const b=await (await fetch(__CDN+file)).blob();const fd=new FormData();fd.append('userImage',new File([b],file.split('/').pop(),{type:'image/jpeg'}));fd.append('imageid',id);fd.append('pic','1');
 const t=await (await fetch('/admin/product_images.asp?service=upload&itemident='+ident,{method:'POST',body:fd})).text();await fetch('/admin/product_images.asp?service=resetcache&itemident='+ident);return t.startsWith('1')?'ok':t.slice(0,60);};
window.__attrs=async function(ident,p){const A='/admin/attributes.asp?ident='+ident+'&';const log=[];const ids=[];
 for(const a of p.attrs){const r=await (await fetch(A+'service=attribute_add&rnd='+Math.random())).text();const pid=(r.match(/data-id=["']?(\d+)/)||[])[1];if(!pid)return {err:'add',r:r.slice(0,300),ids};
  const os=[];for(const o of a.o){const r2=await (await fetch(A+'service=attribute_option_add&property_id='+pid+'&rnd='+Math.random())).text();
   const oid=(r2.match(/name=["']?property_option_id["']?[^>]*value=["']?(\d+)/)||r2.match(/value=["']?(\d+)["']?[^>]*name=["']?property_option_id/)||r2.match(/data-id=["']?(\d+)/)||[])[1];if(!oid)return {err:'opt',r:r2.slice(0,400),ids};os.push(oid);}
  ids.push([pid,os]);}
 for(let i=0;i<p.attrs.length;i++){const a=p.attrs[i],[pid,os]=ids[i];for(let j=0;j<a.o.length;j++){const img=a.o[j][2];if(!img)continue;const b=await (await fetch(__CDN+img)).blob();
   for(const t of ['thumbnail','image']){const fd=new FormData();fd.append('userImage',new File([b],img.split('/').pop(),{type:'image/jpeg'}));fd.append('option_id',os[j]);fd.append('property_id',pid);fd.append('option_image',t);
    const rr=await (await fetch('/admin/attributes.asp?service=upload&ident='+ident,{method:'POST',body:fd})).text();if(!rr.startsWith('1'))log.push('up '+pid+' '+os[j]+' '+rr.slice(0,60));}}}
 for(let i=0;i<p.attrs.length;i++){const a=p.attrs[i],[pid,os]=ids[i];const q=new URLSearchParams();
  q.append('property_name',a.n);q.append('property_view',String(a.v));q.append('property_type',String(a.t));q.append('property_mandatory','0');q.append('property_status','1');
  a.o.forEach((o,j)=>{const oid=os[j];q.append('property_option_id',oid);q.append('property_option_name_'+oid,o[0]);q.append('property_option_status_'+oid,'1');q.append('property_option_price_'+oid,String(o[1]));q.append('property_option_color_'+oid,'');
   q.append('property_option_thumbnail_'+oid,o[2]?'attribute_'+pid+'_'+oid+'_s.jpg':'');q.append('property_option_image_'+oid,o[2]?'attribute_'+pid+'_'+oid+'_m.jpg':'');});
  const rr=await (await fetch('/admin/attributes.asp?service=attribute_update&defer_cache=1&ident='+ident+'&property_id='+pid+'&property_section=undefined&sortindex='+i,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest'},body:q.toString()})).text();
  if(!/^"?1"?\s*$/.test(rr))log.push('upd '+pid+' '+rr.slice(0,80));}
 await fetch(A+'service=attributes_refresh_cache');return {ids:ids.map(x=>x[0]+':'+x[1].length),log};};
window.__one=async function(p,cost){const r={m:p.m};const c=await __mk(p,cost);r.mk=c;if(!c.ident)return r;const id=c.ident;r.desc=await __desc(id,p);if(p.dims)r.img=await __img(id,p.dims);r.attrs=await __attrs(id,p);return r;};
