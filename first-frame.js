// The iPhone's own light or dark, before the first frame and whenever it changes. A file of its own: the page allows no
// inline script.
;(function () {
  var dark = window.matchMedia('(prefers-color-scheme: dark)')
  function apply() {
    var mode = dark.matches ? 'dark' : 'light'
    document.documentElement.setAttribute('data-mode', mode)
    document.documentElement.setAttribute('data-theme', 'booth-' + mode)
  }
  apply()
  dark.addEventListener('change', apply)
})()
