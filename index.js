  // يفعّل الأنيميشن بعد تحميل الصفحة
  window.addEventListener('load', function () {
    document.body.classList.add('loaded');
  });



  /* Section 2 */


   // لمس البطاقة يبدّل الحالة في الجوال
  document.querySelectorAll('.service-card').forEach(card=>{
    let shown = false;
    card.addEventListener('touchstart', ()=>{
      shown = !shown;
      card.classList.toggle('show-image', shown);
    }, {passive:true});
  });



  /* Section 3 */

  (function() {
  const track = document.querySelector('.marquee-track');
  const marquee = document.querySelector('.marquee');
  if (!track || !marquee) return;

  const setMarqueeDistance = () => {
    const trackWidth = track.scrollWidth;
    const distance = -(trackWidth / 2);

    // نحسب مدة الحركة بشكل مناسب حسب الطول
    const durationMs = Math.max(10000, Math.min(45000, Math.abs(distance) * 0.06));
    const durationSec = Math.round(durationMs / 1000);

    marquee.style.setProperty('--marquee-distance', distance + 'px');
    marquee.style.setProperty('--marquee-duration', durationSec + 's');
  };

  window.addEventListener('load', setMarqueeDistance);
  window.addEventListener('resize', () => {
    clearTimeout(window.__marqueeResizeTimer);
    window.__marqueeResizeTimer = setTimeout(setMarqueeDistance, 120);
  });
})();




/* Section 4*/


  const btns = document.querySelectorAll('.pricing-toggle .toggle-btn');
  const amounts = document.querySelectorAll('.price-card .amount');

  btns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      btns.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.dataset.plan; // "cash" | "bnpl"
      amounts.forEach(el=>{
        const value = el.dataset[mode]; // data-cash / data-bnpl
        el.textContent = value;
      });
    });
  });



  /* Section 5 */


  document.querySelectorAll('.footer-bottom .year')
    .forEach(el => el.textContent = new Date().getFullYear());




