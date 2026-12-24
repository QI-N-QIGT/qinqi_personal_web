(() => {
  'use strict';
  const lang = document.querySelector('.language');
  const sibling = lang.getAttribute('href');
  const preserveLocation = () => { lang.setAttribute('href',sibling + location.hash); };
  preserveLocation();
  window.addEventListener('hashchange',preserveLocation);

  const dialog = document.querySelector('dialog');
  if(!dialog || !dialog.showModal) return;
  const data = JSON.parse(document.querySelector('#figures').textContent);
  const image = dialog.querySelector('img');
  const full = dialog.querySelector('.large');
  const controls = dialog.querySelector('.controls');
  const caption = dialog.querySelector('.caption p');
  let set, index, touchStart;
  function select(i) {
    const len = set.slides.length;
    index = (i+len)%len;
    const [file,title] = set.slides[index];
    image.alt = title;
    caption.textContent = title;
    image.src = full.href = 'assets/papers/'+file;
    controls.hidden = len < 2;
    controls.querySelector('span').textContent = (index+1)+' / '+len;
  }
  document.querySelectorAll('[data-fig]').forEach(a=>{
    a.setAttribute('aria-haspopup','dialog');
    a.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
      event.preventDefault();
      set=data[a.dataset.fig];
      dialog.querySelector('h3').textContent=set.title;
      select(0);
      dialog.showModal();
    });
  });
  dialog.querySelector('#previous').addEventListener('click',()=>select(index-1));
  dialog.querySelector('#next').addEventListener('click',()=>select(index+1));
  dialog.querySelector('#close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft')select(index-1);
    if(e.key==='ArrowRight')select(index+1);
  });
  full.addEventListener('touchstart',e=>{touchStart=e.touches.length===1?e.touches[0]:null},{passive:true});
  full.addEventListener('touchend',e=>{
    if(!touchStart)return;
    const dx=e.changedTouches[0].clientX-touchStart.clientX;
    const dy=e.changedTouches[0].clientY-touchStart.clientY;
    if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*2)select(index+(dx<0?1:-1));
    touchStart=null;
  },{passive:true});
})();
