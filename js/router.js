import { renderAdmissions } from './admissions.js';
import { renderStaff, renderEvents, renderNav } from './ui.js';
import { renderFeedback } from './feedback.js';

export function mountRouter({ viewEl, buttons }) {
  const routes = {
    chat: () => viewEl.innerHTML = `<div class="card"><h3>Chat Assistant</h3><p>Ask anything about HKBK admissions, AI&ML, placements, scholarships, or campus.</p></div>`,
    admissions: () => renderAdmissions(viewEl),
    staff: () => renderStaff(viewEl),
    events: () => renderEvents(viewEl),
    nav: () => renderNav(viewEl),
    feedback: () => renderFeedback(viewEl),
  };
  const go = (r) => (routes[r] || routes.chat)();
  buttons.forEach(btn => btn.addEventListener('click', () => go(btn.dataset.route)));
  go('chat');
}
