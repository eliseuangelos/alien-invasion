/* ============ 9. INICIALIZAÇÃO E API PÚBLICA ============ */
btn.addEventListener('click', () => {
  if (busy) return cancel();
  if (isDark()) fadeTo('light'); else reduced() ? fadeTo('dark') : invade();
});
function mount() {
  if (document.getElementById('alien-theme-root')) return;
  document.body.appendChild(host); fly.style.display = 'none'; syncBtn();
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
window.AlienTheme = {
  version: '1.0.0', config: C,
  activate: () => isDark() ? null : (reduced() ? fadeTo('dark') : invade()),
  deactivate: () => isDark() ? fadeTo('light') : null,
  toggle: () => btn.click(), cancel, isDark
};
