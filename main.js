(function(){
  try{ document.querySelectorAll('.lang a').forEach(function(a){ a.addEventListener('click',function(){ localStorage.setItem('skws_info_lang', a.dataset.l); }); }); }catch(e){}
  var lb=document.getElementById('lb'), li=lb.querySelector('img');
  document.querySelectorAll('.phone img,.gallery img').forEach(function(i){ i.addEventListener('click',function(){ li.src=i.src; lb.classList.add('on'); }); });
  lb.addEventListener('click',function(){ lb.classList.remove('on'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') lb.classList.remove('on'); });
  document.querySelectorAll('.gtabs button').forEach(function(b){ b.addEventListener('click',function(){
    document.querySelectorAll('.gtabs button').forEach(function(x){ x.classList.toggle('on', x===b); });
    document.getElementById('gs').hidden = b.dataset.g!=='gs'; document.getElementById('ga').hidden = b.dataset.g!=='ga';
  }); });
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  } else document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
})();
