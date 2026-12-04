const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#mobile-nav');
function closeMenu() {
  nav.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', '메뉴 열기');
}
toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(expanded));
  toggle.setAttribute('aria-label', expanded ? '메뉴 닫기' : '메뉴 열기');
  nav.hidden = !expanded;
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !nav.hidden) { closeMenu(); toggle.focus(); }
});
matchMedia('(min-width: 801px)').addEventListener('change', event => { if(event.matches) closeMenu(); });
const checks = [...document.querySelectorAll('.checks input')];
checks.forEach(input => input.addEventListener('change', () => {
  document.querySelector('.check-progress').textContent = `${checks.filter(item => item.checked).length} / ${checks.length} 항목 확인`;
}));
