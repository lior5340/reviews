window.__sq2=async function(slug){
 const h=new TextDecoder('windows-1255').decode(await (await fetch('/product/'+encodeURIComponent(slug).replace(/%2D/g,'-'))).arrayBuffer());
 const id=(h.match(/itemident":\s*"(\d+)/i)||[])[1];if(!id)return {slug,err:'noid'};
 const pi=await (await fetch('/admin/product_images.asp?itemident='+id)).text();
 const imgid=(pi.match(/<li class="dd-item[^>]*data-id="(\d+)"/)||[])[1];if(!imgid)return {slug,id,err:'noimg'};
 const dd=new DOMParser().parseFromString(h,'text/html');const big=dd.querySelector('#multizoom1')?.getAttribute('src');if(!big)return {slug,id,err:'nobig'};
 const im=new Image();im.src=big+'?r='+Math.random();await im.decode();const w=im.naturalWidth,hh=im.naturalHeight;
 const c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d');x.drawImage(im,0,0);const D=x.getImageData(0,0,w,hh).data;
 const white=(i)=>D[i]>235&&D[i+1]>235&&D[i+2]>235;
 let t=0,b=hh-1,l=0,r=w-1;const rowW=y=>{let n=0;for(let X=0;X<w;X+=2)if(!white((y*w+X)*4))n++;return n>w*0.01};const colW=X=>{let n=0;for(let y=0;y<hh;y+=2)if(!white((y*w+X)*4))n++;return n>hh*0.01};
 while(t<b&&!rowW(t))t++;while(b>t&&!rowW(b))b--;while(l<r&&!colW(l))l++;while(r>l&&!colW(r))r--;
 const cw=r-l+1,ch=b-t+1;const S=1000;
 let nb=0,nw=0;const bw=Math.max(2,Math.round(Math.min(cw,ch)*0.02));for(let y=t;y<=b;y+=3)for(let X=l;X<=r;X+=3){if(y-t<bw||b-y<bw||X-l<bw||r-X<bw){nb++;if(white((y*w+X)*4))nw++}}
 const cut=nw/nb>0.6;const m=cut?Math.round(S*0.02):0;const sc=cut?Math.min((S-2*m)/cw,(S-2*m)/ch):Math.max(S/cw,S/ch);
 if(!cut&&Math.abs(cw/ch-1)<0.02&&w==1000&&hh==1000&&l==0&&t==0)return {slug,id,skip:'already'};
 const o=document.createElement('canvas');o.width=S;o.height=S;const ox=o.getContext('2d');ox.fillStyle='#fff';ox.fillRect(0,0,S,S);ox.imageSmoothingQuality='high';
 const dw=cw*sc,dh=ch*sc;ox.drawImage(c,l,t,cw,ch,(S-dw)/2,(S-dh)/2,dw,dh);
 const blob=await new Promise(res=>o.toBlob(res,'image/jpeg',0.9));
 if(window.__SQDRY)return {slug,id,imgid,big,w,hh,cut,crop:[l,t,cw,ch],url:URL.createObjectURL(blob)};
 const fd=new FormData();fd.append('userImage',new File([blob],'sq.jpg',{type:'image/jpeg'}));fd.append('imageid',imgid);fd.append('pic','1');
 const u=await (await fetch('/admin/product_images.asp?service=upload&itemident='+id,{method:'POST',body:fd})).text();await fetch('/admin/product_images.asp?service=resetcache&itemident='+id);
 return {slug,id,imgid,cut,old:big,size:w+'x'+hh,crop:[l,t,cw,ch],res:u.slice(0,70)};};
