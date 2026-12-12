// Assignment / Lab Report cover page generator (runs fully in the browser)
const $ = id => document.getElementById(id);
const FIELDS = ['inst', 'dept', 'type', 'code', 'title', 'topic', 'members', 'tname', 'tdesig', 'tdept', 'date'];
const KEY = 'cover-page-v1';

function setText(id, value) {            // show/hide a preview element by its text
  const el = $('p-' + id);
  el.textContent = value;
  el.classList.toggle('hide', !value.trim());
}
function render() {
  const v = {}; FIELDS.forEach(f => v[f] = $(f).value.trim());
  setText('inst', v.inst); setText('dept', v.dept); setText('type', v.type);
  setText('code', v.code); setText('title', v.title);
  $('p-topic-wrap').classList.toggle('hide', !v.topic);
  setText('topic', v.topic);
  const box = $('p-members'); box.textContent = '';
  v.members.split('\n').filter(l => l.trim()).forEach(l => { const d = document.createElement('div'); d.textContent = l.trim(); box.appendChild(d); });
  setText('tname', v.tname); setText('tdesig', v.tdesig); setText('tdept', v.tdept);
  $('p-date').textContent = v.date ? new Date(v.date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  $('p-date-wrap').classList.toggle('hide', !v.date);
  try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
  fit();
}
function fit() {                          // scale the A4 sheet down to fit small screens
  const sheet = $('sheet'), stage = $('stageInner');
  const s = Math.min(1, (stage.clientWidth || sheet.offsetWidth) / sheet.offsetWidth);
  sheet.style.transform = `scale(${s})`;
  stage.style.height = sheet.offsetHeight * s + 'px';
}

FIELDS.forEach(f => $(f).addEventListener('input', render));
window.addEventListener('resize', fit);
$('logo').addEventListener('change', e => {
  const file = e.target.files[0]; if (!file) return;
  const r = new FileReader();
  r.onload = () => { $('p-logo').src = r.result; $('p-logo').classList.remove('hide'); fit(); };
  r.readAsDataURL(file);
});
$('clearLogo').onclick = () => { $('logo').value = ''; $('p-logo').removeAttribute('src'); $('p-logo').classList.add('hide'); fit(); };
$('print').onclick = () => window.print();

try {
  const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (saved) FIELDS.forEach(f => { if (saved[f] !== undefined) $(f).value = saved[f]; });
} catch (e) {}
if (!$('date').value) $('date').value = new Date().toISOString().slice(0, 10);
render();
