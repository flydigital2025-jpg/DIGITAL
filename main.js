// AOS-lite
const onScrollAOS = () => {
  const els = document.querySelectorAll('[aos]');
  const trigger = window.innerHeight * 0.9;
  els.forEach(el=>{
    const rect = el.getBoundingClientRect();
    if(rect.top < trigger) el.classList.add('in');
  });
};
document.addEventListener('scroll', onScrollAOS);
document.addEventListener('DOMContentLoaded', onScrollAOS);

// Slider
function initSlider(){
  const slides = document.querySelectorAll('.slide');
  if(!slides.length) return;
  let i=0;
  const show = idx => {
    slides.forEach((s,k)=>s.classList.toggle('active', k===idx));
  };
  show(i);
  document.querySelectorAll('[data-next]').forEach(btn=>btn.onclick=()=>{i=(i+1)%slides.length;show(i)});
  document.querySelectorAll('[data-prev]').forEach(btn=>btn.onclick=()=>{i=(i-1+slides.length)%slides.length;show(i)});
}
document.addEventListener('DOMContentLoaded', initSlider);

// KPI counters
function counter(el, to){
  let start=0; const inc = Math.ceil(to/60);
  const step=()=>{start+=inc; if(start>=to){start=to} el.textContent=start; if(start<to) requestAnimationFrame(step)};
  step();
}
document.addEventListener('DOMContentLoaded', ()=>{
  const boxes = document.querySelectorAll('.kpi [data-to]');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ counter(e.target, parseInt(e.target.dataset.to)); obs.unobserve(e.target); } });
  }, {threshold:0.6});
  boxes.forEach(b=>obs.observe(b));
});