(()=>{
  if(!('IntersectionObserver' in window))return;
  // Enlace del menú de la sección visible
  const links=[...document.querySelectorAll('nav a:not(.mp,.lang)')].map(a=>[a,document.getElementById(a.hash.slice(1))]);
  let busy=false;
  const mark=()=>{
    busy=false;
    let cur=links.filter(([,el])=>el.getBoundingClientRect().top<=innerHeight*.45).pop();
    if(scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=links[links.length-1];
    links.forEach(l=>{const on=l===cur;l[0].classList.toggle('on',on);on?l[0].setAttribute('aria-current','true'):l[0].removeAttribute('aria-current')});
  };
  const queue=()=>{if(!busy){busy=true;requestAnimationFrame(mark)}};
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);mark();
  // Aparición de los bloques al bajar
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    io.unobserve(e.target);e.target.classList.replace('wait','show');
    e.target.addEventListener('animationend',()=>e.target.classList.remove('show'),{once:true});
  }),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('h2,.role,.blocks article,.shots>article,.stack dl,.panel').forEach(el=>{
    if(el.getBoundingClientRect().top<innerHeight)return;
    if(el.matches('article:nth-child(even)'))el.style.setProperty('--d','.1s');
    el.classList.add('wait');io.observe(el);
  });
})();
