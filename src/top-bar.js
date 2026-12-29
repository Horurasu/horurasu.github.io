(function () {
   var bar = document.querySelector('.top-bar');
   if (!bar) return;

   function update() {
      bar.classList.toggle('is-scrolled', window.scrollY > 4);
   }

   window.addEventListener('scroll', update, { passive: true });
   update();
})();
