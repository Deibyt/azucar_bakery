// Main interactions for Jaika Bakery landing
(function(){
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(navToggle){
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Hero slider
  const slides = Array.from(document.querySelectorAll('.hero-visual .slide'));
  const dots = Array.from(document.querySelectorAll('.dots .dot'));
  let idx = 0;
  let timer;

  function go(i){
    slides[idx]?.classList.remove('is-active');
    dots[idx]?.classList.remove('is-active');
    idx = (i + slides.length) % slides.length;
    slides[idx]?.classList.add('is-active');
    dots[idx]?.classList.add('is-active');
  }

  function auto(){
    clearInterval(timer);
    timer = setInterval(()=> go(idx+1), 6000);
  }

  if(slides.length){
    dots.forEach((d, i)=> d.addEventListener('click', ()=> { go(i); auto(); }));
    auto();
  }

  // Sección de contacto sin formulario

  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Fade-in on scroll
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach((el)=> {
      if(el.isIntersecting){
        el.target.classList.add('in');
        observer.unobserve(el.target);
      }
    });
  }, {threshold:.12});

  document.querySelectorAll('.card, .about-media img, .contact-grid')
    .forEach(el=> {
      el.style.opacity = 0;
      el.style.transform = 'translateY(10px)';
      el.style.transition = 'opacity .5s ease, transform .5s ease';
      observer.observe(el);
    });

  const style = document.createElement('style');
  style.textContent = '.in{opacity:1 !important; transform:none !important}';
  document.head.appendChild(style);
})();
