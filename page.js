const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]
const html = document.documentElement
if (location.protocol === 'file:') {
  const cv = $('#cv')
  cv.removeAttribute('download')
  cv.target = '_blank'
  cv.rel = 'noopener'
  cv.querySelector('[lang=en]').textContent = 'View CV'
  cv.querySelector('[lang=zh-CN]').textContent = '查看简历'
}
function save(key, value) {
  try { localStorage.setItem('jz-' + key, value) } catch {}
}
function read(key) {
  try { return localStorage.getItem('jz-' + key) } catch { return null }
}
function language(zh) {
  html.lang = zh ? 'zh-CN' : 'en'
  $('#cv').href = 'Jianing-Zheng-CV' + (zh ? '-zh' : '') + '.pdf'
  $('#message').textContent = ''
}
function dark(active) {
  html.classList.toggle('dark', active)
  $('#theme').setAttribute('aria-pressed', active)
}
language(false)
dark(read('theme') === 'dark')
$('#lang').onclick = () => {
  language(html.lang === 'en')
}
$('#theme').onclick = () => {
  dark(!html.classList.contains('dark'))
  save('theme', html.classList.contains('dark') ? 'dark' : 'light')
}
function menu(open) {
  $('#nav').classList.toggle('show',open)
  $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick = () => menu(!$('#nav').classList.contains('show'))
document.addEventListener('click', e => { if (!e.target.closest('#menu')) menu(false) })
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('show')) {
    menu(false)
    $('#menu').focus()
  }
})
const tabs = $$('[data-filter]')
tabs.forEach(btn => btn.onclick = () => {
  tabs.forEach(tab => tab.setAttribute('aria-pressed',tab === btn))
  const type = btn.dataset.filter
  $$('article').forEach(item => {item.hidden = type !== 'all' && item.dataset.kind !== type})
})
const sections = $$('main>section')
const links = $$('nav a')
function current() {
  const bottom = scrollY + innerHeight >= html.scrollHeight - 3
  const active = bottom ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= 125).at(-1)
  links.forEach(a => {
    if (active && a.hash === '#' + active.id) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',current,{passive:true})
window.addEventListener('resize',current)
current()
let timer
$('#copy').onclick = async () => {
  const email = $('footer a')
  const zh = html.lang === 'zh-CN'
  try {
    await navigator.clipboard.writeText(email.textContent)
    $('#message').textContent = zh ? '已复制' : 'Copied'
  } catch {
    window.getSelection().selectAllChildren(email)
    $('#message').textContent = zh ? '已选中，请复制' : 'Selected. Copy to clipboard.'
  }
  clearTimeout(timer)
  timer = setTimeout(() => {$('#message').textContent = ''},3000)
}
