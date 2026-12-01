const isBride = document.body.dataset.side === 'bride';
const weddingDay = isBride ? 26 : 27;

// Dán link ảnh trực tiếp (https://...) hoặc link chia sẻ Google Drive vào các ô dưới đây.
// Ảnh Google Drive cần đặt quyền "Bất kỳ ai có đường liên kết - Người xem".
const PHOTOS={
  cover:"images/anh-cuoi.webp",
  gallery1:"images/album1.jpg",
  gallery2:"images/album2.jpg",
  gallery3:"images/album3.jpg",
  gallery4:"images/album4.jpg",
  gallery5:"images/album5.jpg"
};
function photoUrl(value){if(!value)return "";const match=value.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/);return match?"https://drive.google.com/thumbnail?id="+match[1]+"&sz=w1600":value}
document.querySelectorAll("[data-photo]").forEach(el=>{const src=photoUrl(PHOTOS[el.dataset.photo]);if(src){const img=document.createElement("img");img.src=src;img.alt="Ảnh cưới Thanh Tòng và Thu An";img.loading="lazy";img.onerror=()=>{img.remove()};el.prepend(img);const ph=el.querySelector(".placeholder");if(ph)ph.remove()}});
function tick(){const t=new Date(`2026-12-${weddingDay}T08:00:00+07:00`).getTime()-Date.now();const s=Math.max(0,Math.floor(t/1000));const values=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];["days","hours","minutes","seconds"].forEach((id,i)=>document.getElementById(id).textContent=String(values[i]).padStart(2,"0"))}tick();setInterval(tick,1000);

/* Tap an album image to view it full screen; swipe to navigate on mobile. */
(()=>{
 const nodes=[...document.querySelectorAll('#gallery .photo')];
 const viewer=document.createElement('div');
 viewer.className='album-lightbox';
 viewer.setAttribute('role','dialog');
 viewer.setAttribute('aria-label','Xem ảnh cưới');
 viewer.setAttribute('aria-modal','true');
 viewer.innerHTML='<button class="close" type="button" aria-label="Đóng">×</button><button class="prev" type="button" aria-label="Ảnh trước">‹</button><img alt="Ảnh cưới phóng to"><button class="next" type="button" aria-label="Ảnh tiếp">›</button><span class="counter"></span>';
 document.body.append(viewer);
 const photo=viewer.querySelector('img'),counter=viewer.querySelector('.counter');
 let current=0,startX=null;
 function valid(){return nodes.map(n=>n.querySelector('img')).filter(n=>n&&n.complete&&n.naturalWidth>0)}
 function show(index){const images=valid();if(!images.length)return;current=(index+images.length)%images.length;photo.src=images[current].src;counter.textContent=(current+1)+' / '+images.length}
 function close(){viewer.classList.remove('open');document.body.style.overflow=''}
 nodes.forEach(node=>node.addEventListener('click',()=>{const image=node.querySelector('img');const images=valid();const ix=images.indexOf(image);if(ix<0)return;show(ix);viewer.classList.add('open');document.body.style.overflow='hidden'}));
 viewer.querySelector('.close').addEventListener('click',close);
 viewer.querySelector('.prev').addEventListener('click',()=>show(current-1));
 viewer.querySelector('.next').addEventListener('click',()=>show(current+1));
 viewer.addEventListener('click',e=>{if(e.target===viewer)close()});
 document.addEventListener('keydown',e=>{if(!viewer.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
 viewer.addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true});
 viewer.addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55)show(current+(dx<0?1:-1));startX=null},{passive:true});
})();

/* Welcome overlay, sharing, save-the-date and gentle mobile animations */
(()=>{
 const intro=document.getElementById('envelopeIntro');
 const opening=document.getElementById('openInvitation');
 const toast=document.getElementById('shareToast');
 let toastTimer;
 function notify(message){toast.textContent=message;toast.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.style.display='none',3100)}
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!sessionStorage.getItem((isBride?'wedding-bride-opened':'wedding-invitation-opened')))document.body.style.overflow='hidden';
 else intro.remove();
 opening?.addEventListener('click',()=>{intro.classList.add('dismissed');document.body.style.overflow='';sessionStorage.setItem((isBride?'wedding-bride-opened':'wedding-invitation-opened'),'yes');setTimeout(()=>intro.remove(),700)});
 const inviteUrl='https://thanhtong99.github.io/wedding-online/'+(isBride?'nha-gai/':'');
 async function share(){
  try{
   if(navigator.share){await navigator.share({title:isBride?'Thiệp cưới Thu An ♥ Thanh Tòng':'Thiệp cưới Thanh Tòng ♥ Thu An',text:`Trân trọng kính mời bạn đến chung vui ngày ${weddingDay}/12/2026!`,url:inviteUrl});return}
   if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(inviteUrl);notify('Đã sao chép đường dẫn thiệp cưới');return}
   const input=document.createElement('textarea');input.value=inviteUrl;input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();const ok=document.execCommand('copy');input.remove();notify(ok?'Đã sao chép đường dẫn thiệp cưới':'Vui lòng sao chép đường dẫn trên thanh địa chỉ');
  }catch(err){if(err.name!=='AbortError')notify('Không thể chia sẻ; hãy sao chép đường dẫn trang')}
 }
 document.getElementById('shareInvite').addEventListener('click',share);
 document.getElementById('quickShare').addEventListener('click',share);
 document.getElementById('saveDate').addEventListener('click',()=>{
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Thanh Tong Thu An//Wedding//VI','BEGIN:VEVENT','UID:wedding-20261227-thanhtong-thuan@invitation','DTSTAMP:20261122T000000Z','DTSTART;TZID=Asia/Ho_Chi_Minh:20261227T080000','DTEND;TZID=Asia/Ho_Chi_Minh:20261227T100000','SUMMARY:Le tan hon Thanh Tong va Thu An','LOCATION:242 Ap Thanh Phong\\, Xa Thanh Hung\\, An Giang','DESCRIPTION:Tran trong kinh moi den chung vui cung gia dinh','END:VEVENT','END:VCALENDAR'];
  if(isBride){for(let i=0;i<lines.length;i++)lines[i]=lines[i].replaceAll('20261227','20261226').replace('Le tan hon Thanh Tong va Thu An','Le vu quy Thu An va Thanh Tong').replace('242 Ap Thanh Phong\\, Xa Thanh Hung\\, An Giang','409 Ap Phuoc Loc\\, Xa Thanh Phu\\, Can Tho');}
  const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=isBride?'le-vu-quy-thu-an-thanh-tong.ics':'le-tan-hon-thanh-tong-thu-an.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Đã tạo lịch cưới để thêm vào điện thoại');
 });
 const back=document.getElementById('backTop');
 function onScroll(){back.style.display=window.scrollY>550?'block':'none'}
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();
 back.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}));
 if('IntersectionObserver' in window&&!reduceMotion){
  const targets=[...document.querySelectorAll('main section:not(.hero)')];
  targets.forEach(el=>el.classList.add('reveal'));
  const ob=new IntersectionObserver((entries)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');ob.unobserve(entry.target)}}),{threshold:0.07});
  document.documentElement.classList.add('reveal-ready');
  targets.forEach(el=>ob.observe(el));
 }
})();

/* Calendar: Monday-first December 2026, with December 27 highlighted. */
(()=>{
 const root=document.getElementById('weddingCalendar');
 ['T2','T3','T4','T5','T6','T7','CN'].forEach(label=>{const cell=document.createElement('span');cell.className='calendar-weekday';cell.textContent=label;root.append(cell)});
 const before=(new Date(2026,11,1).getDay()+6)%7;
 for(let n=0;n<before;n++){const cell=document.createElement('span');cell.setAttribute('aria-hidden','true');root.append(cell)}
 for(let n=1;n<=31;n++){const cell=document.createElement('span');cell.className='calendar-day'+(n===weddingDay?' wedding-day':'');cell.textContent=String(n);if(n===weddingDay){cell.setAttribute('aria-label',`Ngày cưới, ${isBride?'Thứ Bảy':'Chủ nhật'} ${weddingDay} tháng 12 năm 2026`);cell.setAttribute('title','Ngày cưới ♥')}root.append(cell)}
})();
/* Petals stay subtle and are disabled for reduced-motion or hidden tabs. */
(()=>{
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const root=document.getElementById('petalsLayer');
 for(let i=0;i<13;i++){const petal=document.createElement('span');petal.className='petal';petal.style.setProperty('--left',((i*31+13)%100)+'%');petal.style.setProperty('--duration',(10+(i*7)%9)+'s');petal.style.setProperty('--delay',(-(i*13)%18)+'s');petal.style.setProperty('--drift',((i%2?-1:1)*(24+(i*17)%68))+'px');root.append(petal)}
 document.addEventListener('visibilitychange',()=>{root.style.display=document.hidden?'none':''});
})();
/* Original instrumental melody synthesized on demand; no copyrighted audio file required. */
(()=>{
 const btn=document.getElementById('musicToggle');
 const Ctx=window.AudioContext||window.webkitAudioContext;
 let context=null,master=null,loopTimer=null,isPlaying=false,nextStart=0;
 const beat=.57,loopLength=16*beat;
 // A gentle original melody, note frequencies in Hz.
 const melody=[ [0,392],[1,440],[2,523.25],[3,440],[4,392],[5,329.63],[6,349.23],[7,392],[8,440],[9,523.25],[10,587.33],[11,523.25],[12,440],[13,392],[14,349.23],[15,329.63] ];
 const chords=[[0,[261.63,329.63,392]],[4,[220,261.63,349.23]],[8,[261.63,349.23,440]],[12,[196,246.94,392]]];
 function note(freq,start,duration,volume,type='sine'){
  const osc=context.createOscillator(),gain=context.createGain();
  osc.type=type;osc.frequency.setValueAtTime(freq,start);
  gain.gain.setValueAtTime(0.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.08);
  gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
  osc.connect(gain);gain.connect(master);osc.start(start);osc.stop(start+duration+.03);
 }
 function schedule(){
  if(!isPlaying)return;
  let start=nextStart;
  if(start<context.currentTime+.04)start=context.currentTime+.06;
  melody.forEach(([index,freq])=>note(freq,start+index*beat,beat*.88,.13,'sine'));
  chords.forEach(([index,frequencies])=>frequencies.forEach((f,j)=>note(f,start+index*beat,beat*3.9,.028,'triangle')));
  nextStart=start+loopLength;
 }
 async function toggle(){
  if(!Ctx){btn.title='Trình duyệt không hỗ trợ phát nhạc';return}
  if(isPlaying){
   isPlaying=false;clearInterval(loopTimer);loopTimer=null;
   master.gain.setTargetAtTime(0,context.currentTime,.08);
   btn.textContent='♫';btn.classList.remove('is-playing');btn.setAttribute('aria-label','Bật nhạc cưới');btn.setAttribute('aria-pressed','false');btn.title='Bật nhạc cưới';
   return;
  }
  try{
   if(!context){context=new Ctx();master=context.createGain();master.gain.value=0;master.connect(context.destination)}
   await context.resume();master.gain.setTargetAtTime(.75,context.currentTime,.12);
   isPlaying=true;nextStart=context.currentTime+.08;schedule();
   loopTimer=setInterval(schedule,loopLength*1000);
   btn.textContent='Ⅱ';btn.classList.add('is-playing');btn.setAttribute('aria-label','Tắt nhạc cưới');btn.setAttribute('aria-pressed','true');btn.title='Tắt nhạc cưới';
  }catch(err){btn.title='Không thể phát nhạc trên trình duyệt này'}
 }
 btn.addEventListener('click',toggle);
 document.addEventListener('visibilitychange',()=>{if(!context||!master||!isPlaying)return;master.gain.setTargetAtTime(document.hidden?0:.75,context.currentTime,.08)});
})();

/* Offline-validated VietQR matrix for VPBank. Render on canvas to avoid SVG path artifacts. */
(()=>{
 const matrixHex='000000000000000000000000000000000000000000000000001fc463e597f0082fada41a0805d1c030157402e90b1d26ba01751f25215d00824422d120807f5555555fc00005a351400015424665612002d422555cd003573c7e455002434955459001744656d447004979f95d66002747df3d3cc0143a8b5b51000bf3870a5a40018c2962914802b7c212933003338a5a146c01064b3624ce00a5e6c2c5f3005972815537401206c4547e801f6e63c4c63001df2d738550045cd9e64d6800d4bb95561001ec644329b0005501d79657805b4670d38c801f475d2d742012ec08b55f40000a1fa508f007f3a16d2578020927a186240175c15153f100ba6465f451005d7dae25b740209ced003c801fda976d5b100000000000000000000000000000000000000000000000000';
 const side=49,scale=12;
 const bits=BigInt('0x'+matrixHex).toString(2).padStart(side*side,'0');
 const qr=document.getElementById('giftQr');
 if(!qr)return;
 const canvas=document.createElement('canvas');
 canvas.width=side*scale;canvas.height=side*scale;
 canvas.setAttribute('role','img');
 canvas.setAttribute('aria-label','Mã VietQR VPBank chuyển khoản mừng cưới cho Nguyễn Thanh Tòng');
 const ctx=canvas.getContext('2d',{alpha:false});
 ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#000000';
 for(let y=0;y<side;y++){
  for(let x=0;x<side;x++){
   if(bits[y*side+x]==='1')ctx.fillRect(x*scale,y*scale,scale,scale);
  }
 }
 qr.replaceChildren(canvas);
 const account='166025605';
 document.getElementById('copyGiftAccount').addEventListener('click',async()=>{
  try{
   await navigator.clipboard.writeText(account);
   alert('Đã sao chép số tài khoản VPBank');
  }catch(err){
   const el=document.createElement('textarea');el.value=account;document.body.append(el);el.select();
   const copied=document.execCommand('copy');el.remove();
   alert(copied?'Đã sao chép số tài khoản':'Hãy chọn và sao chép số tài khoản hiển thị');
  }
 });
 document.getElementById('downloadGiftQR').addEventListener('click',()=>{
  canvas.toBlob(blob=>{
   if(!blob)return;
   const url=URL.createObjectURL(blob);
   const link=document.createElement('a');link.href=url;link.download='vietqr-mung-cuoi-thanh-tong.png';
   document.body.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(url),1500);
  },'image/png');
 });
})();


/* Full-screen album with horizontal swipes, alternating transitions and auto-exit after last page. */
(()=>{
 const overlay=document.getElementById('albumBook');
 const openButton=document.getElementById('openAlbumBook');
 const closeButton=document.getElementById('closeAlbumBook');
 const stage=document.getElementById('albumBookStage');
 const track=document.getElementById('albumBookTrack');
 const previousButton=document.getElementById('albumBookPrev');
 const nextButton=document.getElementById('albumBookNext');
 const count=document.getElementById('bookPageCount');
 const progress=document.getElementById('bookProgressFill');
 const hint=document.getElementById('bookSwipeHint');
 const error=document.getElementById('bookImageError');
 const pages=['bia.webp',...Array.from({length:10},(_,i)=>'spread_'+String(i+1).padStart(3,'0')+'.webp')].map(name=>'images/album-book/'+name);
 const effects=['slide','fade','zoom','flip'];
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let pageIndex=0,transitioning=false,startX=0,startY=0,tracking=false,previousOverflow='',previousFocus=null;
 const active=()=>track.querySelector('.book-page-image:last-child');
 function urlFor(index){return pages[index]}
 function preload(index){
  if(index<0||index>=pages.length)return;
  const image=new Image();image.src=urlFor(index);
 }
 function updateStatus(){
  count.textContent=(pageIndex+1)+' / '+pages.length;
  progress.style.width=((pageIndex+1)/pages.length*100)+'%';
  hint.textContent=pageIndex===pages.length-1?'Đã đến trang cuối · Vuốt tiếp để trở về thiệp':'Vuốt trái hoặc phải để chuyển trang';
  previousButton.disabled=pageIndex===0;
  previousButton.style.opacity=pageIndex===0?'.35':'1';
 }
 function attachImageHandlers(img,index){
  const handle=()=>{if(index===pageIndex)error.hidden=img.naturalWidth>0};
  img.addEventListener('load',handle,{once:true});
  img.addEventListener('error',()=>{if(index===pageIndex)error.hidden=false},{once:true});
 }
 function openBook(){
  if(overlay.classList.contains('open'))return;
  previousFocus=document.activeElement;
  previousOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  pageIndex=0;transitioning=false;
  track.innerHTML='';
  const img=document.createElement('img');
  img.className='book-page-image';img.alt='Bìa album cưới';img.draggable=false;
  attachImageHandlers(img,0);img.src=urlFor(0);track.append(img);
  error.hidden=true;updateStatus();
  overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');
  closeButton.focus({preventScroll:true});
  preload(1);
 }
 function closeBook(){
  if(!overlay.classList.contains('open'))return;
  overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');
  document.body.style.overflow=previousOverflow;
  track.querySelectorAll('.book-page-image').forEach((img,i)=>{if(i>0)img.remove()});
  transitioning=false;tracking=false;
  if(previousFocus&&previousFocus.focus)previousFocus.focus({preventScroll:true});
 }
 function turn(direction){
  if(!overlay.classList.contains('open')||transitioning)return;
  const target=pageIndex+direction;
  if(target<0)return;
  if(target>=pages.length){closeBook();return}
  const old=active();
  const next=document.createElement('img');
  next.className='book-page-image';next.draggable=false;
  next.alt=target===0?'Bìa album cưới':'Trang album cưới '+target+' trên '+(pages.length-1);
  next.style.zIndex='2';
  const oldIndex=pageIndex;
  pageIndex=target;error.hidden=true;
  attachImageHandlers(next,target);
  next.src=urlFor(target);
  track.append(next);updateStatus();
  preload(target+1);
  preload(target-1);
  if(reduceMotion){
   old.remove();next.style.zIndex='';return;
  }
  transitioning=true;
  const kind=effects[(Math.max(oldIndex,target)-1+effects.length)%effects.length];
  const variant=(kind==='slide'?'slide':kind);
  old.classList.add('book-transition-'+variant+'-out'+(variant==='slide'?(direction>0?'-next':'-prev'):''));
  next.classList.add('book-transition-'+variant+'-in'+(variant==='slide'?(direction>0?'-next':'-prev'):''));
  let done=false;
  function finish(){if(done)return;done=true;old.remove();next.className='book-page-image';next.style.zIndex='';transitioning=false}
  next.addEventListener('animationend',finish,{once:true});
  setTimeout(finish,680);
 }
 openButton.addEventListener('click',openBook);
 closeButton.addEventListener('click',closeBook);
 previousButton.addEventListener('click',()=>turn(-1));
 nextButton.addEventListener('click',()=>turn(1));
 stage.addEventListener('touchstart',e=>{
  if(e.touches.length!==1){tracking=false;return}
  startX=e.touches[0].clientX;startY=e.touches[0].clientY;tracking=true;
 },{passive:true});
 stage.addEventListener('touchend',e=>{
  if(!tracking)return;tracking=false;
  const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.1)turn(dx<0?1:-1);
 },{passive:true});
 stage.addEventListener('touchcancel',()=>tracking=false,{passive:true});
 // Desktop dragging also turns pages; touch is handled only by the touch events above.
 stage.addEventListener('mousedown',e=>{if(e.button!==0)return;startX=e.clientX;startY=e.clientY;tracking=true});
 window.addEventListener('mouseup',e=>{
  if(!tracking||e.detail===0||!overlay.classList.contains('open'))return;
  tracking=false;const dx=e.clientX-startX,dy=e.clientY-startY;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy))turn(dx<0?1:-1);
 });
 overlay.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();closeBook()}
  else if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}
  else if(e.key==='ArrowRight'){e.preventDefault();turn(1)}
  else if(e.key==='Tab'){
   const focusables=[closeButton,previousButton,nextButton].filter(el=>!el.disabled);
   const first=focusables[0],last=focusables[focusables.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 });
})();
