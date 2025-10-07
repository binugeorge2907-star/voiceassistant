import { saveFeedback, exportCSV } from './storage.js';

export function renderFeedback(view){
  view.innerHTML = '';
  const c = document.createElement('div'); c.className = 'card';
  c.innerHTML = `
    <h3>Feedback</h3>
    <div class="row"><input id="name" placeholder="Your name (optional)" /></div>
    <div class="row"><input id="contact" placeholder="Phone/Email (optional)" /></div>
    <div class="row">Staff: <span id="stars-staff" class="stars" data-val="0">☆☆☆☆☆</span></div>
    <div class="row">Hospitality: <span id="stars-hosp" class="stars" data-val="0">☆☆☆☆☆</span></div>
    <div class="row">Campus: <span id="stars-campus" class="stars" data-val="0">☆☆☆☆☆</span></div>
    <div class="row">First Experience: <span id="stars-first" class="stars" data-val="0">☆☆☆☆☆</span></div>
    <textarea id="comments" rows="4" placeholder="Comments"></textarea>
    <div class="row">
      <button id="save">Save</button>
      <button id="export">Export CSV</button>
    </div>`;
  view.appendChild(c);

  const bindStars = (id) => {
    const el = c.querySelector(id);
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect();
      const pos = Math.min(5, Math.max(1, Math.ceil(((e.clientX - rect.left)/rect.width)*5)));
      el.dataset.val = String(pos);
      el.textContent = '★★★★★'.slice(0,pos) + '☆☆☆☆☆'.slice(pos);
    });
  };
  ['#stars-staff','#stars-hosp','#stars-campus','#stars-first'].forEach(bindStars);

  c.querySelector('#save').addEventListener('click', async () => {
    const item = {
      name: c.querySelector('#name').value.trim(),
      contact: c.querySelector('#contact').value.trim(),
      staff: Number(c.querySelector('#stars-staff').dataset.val || 0),
      hospitality: Number(c.querySelector('#stars-hosp').dataset.val || 0),
      campus: Number(c.querySelector('#stars-campus').dataset.val || 0),
      firstExp: Number(c.querySelector('#stars-first').dataset.val || 0),
      comments: c.querySelector('#comments').value.trim(),
    };
    await saveFeedback(item);
    alert('Thanks! Your feedback is saved locally. Use Export CSV to download.');
  });

  c.querySelector('#export').addEventListener('click', exportCSV);
}
