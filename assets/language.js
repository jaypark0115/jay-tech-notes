// The static links also work without JavaScript. Keep a shared section fragment
// when the reader changes languages after following an in-page link.
(() => {
  const link = document.querySelector('.site-language a');
  if (!link) return;
  const update = () => { link.hash = location.hash; };
  update();
  window.addEventListener('hashchange', update);
})();
