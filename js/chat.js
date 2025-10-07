import { speak } from './tts.js';
import { matchIntent } from './intents.js';
import { pivot } from './pivot.js';

let logEl, inputEl, sendBtn, micBtn;

export function setupChatUI(refs) {
  ({ logEl, inputEl, sendBtn, micBtn } = refs);
  sendBtn.addEventListener('click', send);
  inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
  window.addEventListener('user-utterance', e => handleMessage(e.detail.text));
}

export function addUserMsg(text){
  const el = document.createElement('div');
  el.className = 'msg user';
  el.textContent = text;
  logEl.appendChild(el); logEl.scrollTop = logEl.scrollHeight;
}

export function addBotMsg(text){
  const el = document.createElement('div');
  el.className = 'msg bot';
  el.textContent = text;
  logEl.appendChild(el); logEl.scrollTop = logEl.scrollHeight;
  speak(text);
}

export function greet(){
  const hi = `Hello there! I'm HK‑Counselor, your personal guide at HKBK College of Engineering. What can I help you discover today?`;
  addBotMsg(hi);
}

function send(){
  const text = (inputEl.value || '').trim();
  if (!text) return;
  addUserMsg(text); inputEl.value = '';
  handleMessage(text);
}

function handleMessage(text){
  const intent = matchIntent(text);
  const reply = pivot(intent, text);
  addBotMsg(reply);
}
