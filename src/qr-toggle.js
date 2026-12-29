(function () {
   var toggleBtn = document.getElementById('qrToggle');
   var panel = document.getElementById('qrPanel');
   var qrContainer = document.getElementById('qrCode');

   if (!panel || !qrContainer) return;

   var rendered = false;
   var closeBtn = document.getElementById('qrClose');
   var shareBtn = document.getElementById('shareToggle');

   function renderQr() {
      if (!rendered) {
         new QRCode(qrContainer, {
            text: 'https://horurasu.github.io/',
            width: 140,
            height: 140,
            colorDark: '#000000',
            colorLight: '#f3ead6',
            correctLevel: QRCode.CorrectLevel.M
         });
         rendered = true;
      }
   }

   function setOpen(isOpen) {
      panel.classList.toggle('open', isOpen);
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', isOpen);
   }

   function toggleQrPanel() {
      renderQr();
      var willOpen = !panel.classList.contains('open');
      setOpen(willOpen);
      if (willOpen && closeBtn) closeBtn.focus({ preventScroll: true });
   }

   function closeQrPanel() {
      setOpen(false);
      if (shareBtn) shareBtn.focus({ preventScroll: true });
   }

   window.toggleQrPanel = toggleQrPanel;

   if (closeBtn) closeBtn.addEventListener('click', closeQrPanel);

   document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) closeQrPanel();
   });

   if (toggleBtn) {
      toggleBtn.addEventListener('click', function (e) {
         e.stopPropagation();
         toggleQrPanel();
      });
   }

   document.addEventListener('click', function (e) {
      var clickedToggle = (toggleBtn && toggleBtn.contains(e.target)) ||
         (e.target.closest && e.target.closest('[data-share="qr"]'));
      if (!panel.contains(e.target) && !clickedToggle) {
         setOpen(false);
      }
   });
})();
