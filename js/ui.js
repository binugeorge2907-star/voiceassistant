export const state = { cache: {} };

export function renderCard(view, title, body){
  const c = document.createElement('div');
  c.className = 'card';
  c.innerHTML = `<h3>${title}</h3><p>${body}</p>`;
  view.appendChild(c);
}

async function loadJSON(path){
  if (state.cache[path]) return state.cache[path];
  const res = await fetch(path); const json = await res.json();
  state.cache[path] = json; return json;
}

export async function renderStaff(view){
  view.innerHTML = '';
  const data = await loadJSON('./data/staff.json');
  const wrap = document.createElement('div');
  wrap.className = 'grid';
  data.forEach(f => {
    const c = document.createElement('div');
    c.className = 'card';
    c.innerHTML = `<h4>${f.name}</h4><div class="badge">${f.designation}</div><p>${f.expertise}</p><p><i>Subjects:</i> ${f.subjects.join(', ')}</p>`;
    wrap.appendChild(c);
  });
  view.appendChild(wrap);
}

export async function renderEvents(view){
  view.innerHTML = '';
  const data = await loadJSON('./data/events.json');
  data.forEach(e => {
    const c = document.createElement('div');
    c.className = 'card';
    c.innerHTML = `<h4>${e.title}</h4><p>${e.date} · ${e.venue}</p><p>${e.desc}</p>`;
    view.appendChild(c);
  });
}

export async function renderNav(view){
  view.innerHTML = '';
  const data = await loadJSON('./data/nav.json');
  data.forEach(n => {
    const c = document.createElement('div');
    c.className = 'card';
    c.innerHTML = `<h4>${n.place}</h4><p>${n.brief}</p>`;
    view.appendChild(c);
  });
}
