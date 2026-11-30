/* Builds the contact email in the browser so it never appears as plain text in the page source
   (keeps address-harvesting bots away). Links use: <a href="fallback" data-email="show|link" data-subject="..."> */
(function () {
  var k = 'bW9jLm9sZmF0YWRhbmVodGFAb2xsZWg=';
  function email() { return atob(k).split('').reverse().join(''); }
  window.adfEmail = email;
  function apply() {
    var links = document.querySelectorAll('[data-email]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], s = a.getAttribute('data-subject');
      a.href = 'mailto:' + email() + (s ? '?subject=' + encodeURIComponent(s) : '');
      if (a.getAttribute('data-email') === 'show') a.textContent = email();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
