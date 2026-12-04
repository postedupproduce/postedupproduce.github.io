/* Posted Up: tap-to-play video with an end-screen button (Dec 3, 2026). One shared file.
   Any element with data-vid="/video/x.mp4" opens it full screen. Optional: data-poster, data-cta (button text), data-href
   ("#id" closes and scrolls there; anything else navigates, keeping the page's ?s= tag). Videos are silent, so they autoplay muted inline. */
(function(){
  if(window.puVid)return;
  var css='#pu-vid{position:fixed;inset:0;z-index:9999;background:rgba(14,24,18,.94);display:flex;align-items:center;justify-content:center;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom))}'
   +'#pu-vid .w{position:relative;height:min(86vh,calc((100vw - 24px)*16/9));aspect-ratio:9/16;max-width:calc(100vw - 24px)}'
   +'#pu-vid video{width:100%;height:100%;border-radius:18px;background:#24392C;display:block}'
   +'#pu-vid .x{position:absolute;top:-6px;right:-6px;width:44px;height:44px;border-radius:50%;border:0;background:#F8F2E6;color:#24392C;font:700 22px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)}'
   +'#pu-vid .end{position:absolute;left:12px;right:12px;bottom:18px;display:none;flex-direction:column;gap:8px}#pu-vid.done .end{display:flex}'
   +'#pu-vid .end a,#pu-vid .end button{display:flex;align-items:center;justify-content:center;min-height:54px;border-radius:14px;font:800 18px system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0}'
   +'#pu-vid .end a{background:#C4432B;color:#fff}#pu-vid .end button{background:#F8F2E6;color:#24392C}'
   +'#pu-vid :focus-visible{outline:3px solid #E8B23A;outline-offset:2px}'
   +'.vidbtn{display:inline-flex;align-items:center;gap:10px;min-height:48px;border:2px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:700 16px system-ui,sans-serif;padding:8px 18px;cursor:pointer}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var last=null;
  function tag(){var s=new URLSearchParams(location.search).get('s')||'';return s.replace(/[^a-z0-9-]/gi,'').slice(0,30);}
  function close(){var o=document.getElementById('pu-vid');if(o){var v=o.querySelector('video');try{v.pause();}catch(e){}o.remove();}document.documentElement.style.overflow='';if(last)try{last.focus();}catch(e){}}
  function open(b){
    last=b;close();last=b;
    var o=document.createElement('div');o.id='pu-vid';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',b.getAttribute('data-label')||'How it works video');
    var w=document.createElement('div');w.className='w';
    var v=document.createElement('video');v.src=b.getAttribute('data-vid');if(b.getAttribute('data-poster'))v.poster=b.getAttribute('data-poster');
    v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.controls=true;v.autoplay=true;v.preload='auto';
    var x=document.createElement('button');x.type='button';x.className='x';x.setAttribute('aria-label','Close video');x.textContent='✕';x.onclick=close;
    var end=document.createElement('div');end.className='end';
    var href=b.getAttribute('data-href')||'/';var a=document.createElement('a');a.textContent=(b.getAttribute('data-cta')||'Order now')+' →';
    if(href.charAt(0)==='#'){a.href=href;a.onclick=function(e){e.preventDefault();close();var t=document.querySelector(href);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});};}
    else{var t=tag();a.href=href+(t&&href.indexOf('s=')<0?(href.indexOf('?')<0?'?':'&')+'s='+encodeURIComponent(t):'');}
    var again=document.createElement('button');again.type='button';again.textContent='Watch again';again.onclick=function(){o.classList.remove('done');v.currentTime=0;v.play();};
    end.appendChild(a);end.appendChild(again);
    v.addEventListener('ended',function(){o.classList.add('done');a.focus();});
    w.appendChild(v);w.appendChild(x);w.appendChild(end);o.appendChild(w);
    o.addEventListener('click',function(e){if(e.target===o)close();});
    document.body.appendChild(o);document.documentElement.style.overflow='hidden';x.focus();
    var p=v.play();if(p&&p.catch)p.catch(function(){});
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.getElementById('pu-vid'))close();});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-vid]');if(b){e.preventDefault();open(b);}});
  window.puVid=open;
})();
