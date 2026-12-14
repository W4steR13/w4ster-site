(() => {
  const canvas=document.getElementById('winter-snow'),toggle=document.querySelector('.winter-toggle');
  if(!canvas||!toggle)return;
  const ctx=canvas.getContext('2d'),label=toggle.querySelector('.winter-toggle-text');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let enabled=!reduced.matches,frame=0,last=0,w=0,h=0,flakes=[];
  try{const saved=sessionStorage.getItem('w4ster-winter-snow');if(saved!==null&&!reduced.matches)enabled=saved==='on';}catch(e){}
  function resize(){
    w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
    const count=Math.min(105,Math.max(32,Math.round(w*h/16000)));
    flakes=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:.7+Math.random()*2,vy:16+Math.random()*37,vx:-7+Math.random()*14,phase:Math.random()*Math.PI*2,a:.18+Math.random()*.55}));
  }
  function draw(now){
    const dt=last?Math.min((now-last)/1000,.05):0;last=now;
    ctx.clearRect(0,0,w,h);
    for(const f of flakes){
      f.x+=(f.vx+Math.sin(now*.0008+f.phase)*8)*dt;f.y+=f.vy*dt;
      if(f.y>h+5){f.y=-5;f.x=Math.random()*w;}if(f.x>w+5)f.x=-5;if(f.x< -5)f.x=w+5;
      ctx.beginPath();ctx.fillStyle='rgba(230,243,255,'+f.a+')';ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();
    }
    frame=requestAnimationFrame(draw);
  }
  function sync(){
    cancelAnimationFrame(frame);frame=0;last=0;
    toggle.setAttribute('aria-pressed',String(enabled));toggle.setAttribute('aria-label',enabled?'Выключить снегопад':'Включить снегопад');
    label.textContent=enabled?'СНЕГ: ВКЛ':'СНЕГ: ВЫКЛ';
    if(enabled&&!document.hidden)frame=requestAnimationFrame(draw);else ctx.clearRect(0,0,w,h);
  }
  if(!ctx){toggle.hidden=true;return;}
  resize();sync();window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',sync);
  toggle.addEventListener('click',()=>{enabled=!enabled;try{sessionStorage.setItem('w4ster-winter-snow',enabled?'on':'off');}catch(e){}sync();});
  reduced.addEventListener('change',e=>{if(e.matches){enabled=false;sync();}});
})();
