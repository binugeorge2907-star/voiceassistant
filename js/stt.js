export function setupSTT({ enabledCheckbox, micBtn, onTranscript }){
  const hasAPI = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  if (!hasAPI){ enabledCheckbox.disabled = true; micBtn.disabled = true; return; }
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new Rec(); rec.continuous = false; rec.interimResults = false; rec.lang = 'en-IN';

  let enabled = false; enabledCheckbox.addEventListener('change', () => enabled = enabledCheckbox.checked);

  let holding = false;
  micBtn.addEventListener('mousedown', () => { if (!enabled) return; holding = true; rec.start(); });
  window.addEventListener('mouseup', () => { if (!enabled || !holding) return; holding = false; try{ rec.stop(); }catch{} });

  rec.onresult = (e) => {
    const txt = Array.from(e.results).map(r => r[0].transcript).join(' ');
    if (txt && onTranscript) onTranscript(txt);
  };
  rec.onerror = (e) => console.warn('STT error', e);
}
