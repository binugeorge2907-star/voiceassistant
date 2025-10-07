import { mountRouter } from './router.js';
import { setupSTT } from './stt.js';
import { addUserMsg, addBotMsg, setupChatUI, greet } from './chat.js';
import { startClock } from './clock.js';

startClock(document.getElementById('clock'));

// Simple client-side router buttons
mountRouter({
  viewEl: document.getElementById('view'),
  buttons: document.querySelectorAll('[data-route]')
});

// Chat UI
setupChatUI({
  logEl: document.getElementById('chatLog'),
  inputEl: document.getElementById('userText'),
  sendBtn: document.getElementById('sendBtn'),
  micBtn: document.getElementById('micBtn'),
});

// TTS greet
greet();

// Optional STT
setupSTT({
  enabledCheckbox: document.getElementById('micEnabled'),
  micBtn: document.getElementById('micBtn'),
  onTranscript: (text) => {
    addUserMsg(text);
    window.dispatchEvent(new CustomEvent('user-utterance', { detail: { text } }));
  }
});

// PWA
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js').catch(console.warn);
}
