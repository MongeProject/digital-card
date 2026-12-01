document.addEventListener("DOMContentLoaded", () => {
    const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
    const icons = [svg('<path d="M5 3h4l2 5-3 2c2 4 3 5 7 7l2-3 5 2v4c0 1-2 2-4 1C9 19 5 15 3 6c-1-2 1-3 2-3z"/>'), svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/>'), svg('<path d="M4 17 2 22l6-2a10 10 0 1 0-4-3zM8 7l2 4-1 1 4 4 2-2 3 2"/>'), svg('<path d="m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M16 8l2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" transform="translate(1 0) scale(.9)"/>')];
    const quick = [['Call', 'tel:' + profile.phone], ['Email', 'mailto:' + profile.email], ['WhatsApp', profile.whatsapp ? 'https://wa.me/' + profile.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent('¡Hola Carlos! Vi tu tarjeta digital y me gustaría conectar contigo.') : null], ['Website', profile.website]];
    quick.forEach(([name, url], i) => { const el = document.createElement(url ? 'a' : 'button'); if (url) el.href = url; else { el.disabled = true; el.title = 'WhatsApp coming soon' } el.innerHTML = `<span class="circle">${icons[i]}</span>${name}`; document.querySelector('#quick').append(el) });
    const social = [['Facebook', profile.facebook, '<span class="brand" style="background:#0866ff">f</span>'], ['GitHub', profile.github, svg('<path fill="white" d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.2-1.6-1.2-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.3-3.3c-.1-.3-.6-1.6.1-3.3 0 0 1-.3 3.4 1.3a12 12 0 0 1 6.2 0C18 4 19 4.3 19 4.3c.7 1.7.2 3 .1 3.3a4.7 4.7 0 0 1 1.3 3.3c0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3c0 .3.2.6.8.5A11.2 11.2 0 0 0 12 .8z"/>')], ['Instagram', profile.instagram, svg('<defs><linearGradient id="ig"><stop stop-color="#ffbf45"/><stop offset=".5" stop-color="#e83176"/><stop offset="1" stop-color="#8844ff"/></linearGradient></defs><g fill="none" stroke="url(#ig)" stroke-width="2.4"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.5"/></g><circle cx="18" cy="6" r="1.5" fill="#e83176"/>')], ['Cash App', profile.cash, '<span class="brand" style="background:#00c832">$</span>'], ['Venmo', profile.venmo, '<span class="brand" style="background:#008cff;font-style:italic">V</span>']];
    social.forEach(([name, url, icon]) => { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.innerHTML = icon + name; document.querySelector('#social').append(a) });
    const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:' + profile.lastName + ';' + profile.firstName + ';;;',
    'FN:' + profile.name,
    'TEL;TYPE=CELL:' + profile.phone,
    'END:VCARD',
    ''
].join('\r\n');

document.querySelector('#save').href =
    URL.createObjectURL(
        new Blob([vcard], {
            type: 'text/vcard;charset=utf-8'
        })
    );
    const dialog = document.querySelector('#qrDialog'); document.querySelector('#openQR').onclick = () => dialog.showModal(); document.querySelector('#closeQR').onclick = () => dialog.close(); dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() }); document.querySelector('#qrLink').href = profile.qr; document.querySelector('#qrLink').textContent = profile.qr.replace(/^https?:\/\//, '');
});
// Theme preference is stored locally when available.
const themeToggle = document.querySelector('#themeToggle');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.innerHTML = theme === 'dark' ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>' : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg>'; 
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('.rule img').src = 'assets/images/' + (theme === 'dark' ? 'cm-wht-logo.png' : 'cm-blk-logo.png');
}
// let initialTheme = 'dark';
// try { if (localStorage.getItem('cm-theme') === 'light') initialTheme = 'light'; } catch (_) {}
// applyTheme(initialTheme);
applyTheme('dark');
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('cm-theme', theme); } catch (_) {}
});
