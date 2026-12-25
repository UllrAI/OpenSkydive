const menus = document.querySelectorAll('.mast details')
document.addEventListener('click', event => {
  for (const menu of menus) {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false
  }
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  for (const menu of menus) {
    if (menu.open) {
      menu.open = false
      menu.querySelector('summary').focus()
    }
  }
})

// Preserve links shared from the original single-page demo.
if (document.body.classList.contains('home') &&
    (location.hash === '#workspace' || new URLSearchParams(location.search).has('task'))) {
  location.replace('demo/' + location.search + location.hash)
}

for (const magx of document.querySelectorAll('.magx')) {
  if (!('IntersectionObserver' in window)) break
  const observer = new IntersectionObserver(([entry]) => {
    if (document.hidden || entry.intersectionRatio < 0.5) return
    document.removeEventListener('visibilitychange', observe)
    observer.disconnect()
    const {umamiEventPage: page, umamiEventLanguage: language,
      umamiEventPlacement: placement, umamiEventVariant: variant,
      umamiEventContent: content} = magx.dataset
    const record = () => window.umami?.track('magxai-impression', {page, language, placement, variant, content})
    if (window.umami) record()
    else window.addEventListener('load', record, {once: true})
  }, {threshold: 0.5})
  function observe() {
    if (document.hidden) observer.disconnect()
    else observer.observe(magx)
  }
  document.addEventListener('visibilitychange', observe)
  observe()
}
