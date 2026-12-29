// El año escrito en el HTML es el mínimo; a partir de ahí se actualiza solo.
document.addEventListener('DOMContentLoaded', function () {
   var el = document.getElementById('current-year');
   if (!el) return;
   el.textContent = Math.max(Number(el.textContent), new Date().getFullYear());
});
