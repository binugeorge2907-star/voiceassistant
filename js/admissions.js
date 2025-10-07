import { renderCard } from './ui.js';

export function renderAdmissions(view){
  view.innerHTML = '';
  renderCard(view, 'Admissions — Quick Start', `I’ll ask a few short questions and then give you an eligibility & documents summary.`);

  const list = document.createElement('div');
  list.className = 'card';
  list.innerHTML = `
    <div class="row"><label>Entry Path:</label>
      <select id="path">
        <option>KCET</option><option>JEE</option><option>Management</option>
      </select>
    </div>
    <div class="row"><label>12th %:</label><input id="p12" type="number" min="0" max="100" /></div>
    <div class="row"><label>PCM %:</label><input id="pcm" type="number" min="0" max="100" /></div>
    <div class="row"><label>AI&ML Branch?</label><select id="branch"><option>Yes</option><option>No</option></select></div>
    <button id="admitGo">Check</button>
  `;
  view.appendChild(list);

  list.querySelector('#admitGo').addEventListener('click', () => {
    const path = list.querySelector('#path').value;
    const p12 = Number(list.querySelector('#p12').value || 0);
    const pcm = Number(list.querySelector('#pcm').value || 0);

    const eligible = p12 >= 45 && pcm >= 45; // demo rule
    const summary = document.createElement('div');
    summary.className = 'card';
    summary.innerHTML = `
      <h3>Result</h3>
      <p><b>Eligibility:</b> ${eligible ? 'Likely Eligible' : 'Needs Review'}</p>
      <p><b>Path:</b> ${path}. I’ll guide you through documents and timelines.</p>
      <ul>
        <li>10th & 12th marksheets</li>
        <li>ID proof & photographs</li>
        <li>Entrance rank/score (for KCET/JEE)</li>
        <li>Transfer/Migration certificates (if applicable)</li>
      </ul>
      <button id="nextSteps">Show Next Steps</button>
    `;
    view.appendChild(summary);

    summary.querySelector('#nextSteps').addEventListener('click', () => {
      renderCard(view, 'Next Steps', `
        1) Fill the application form. 2) Upload documents. 3) Pay the application fee. 
        I can keep the checklist handy for your visit to the Admissions Office.
      `);
    });
  });
}
