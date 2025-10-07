export function startClock(el){
  const fmt = () => new Date().toLocaleString(undefined, { weekday:'long', year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });
  const tick = () => el.textContent = fmt();
  tick(); setInterval(tick, 15000);
}
