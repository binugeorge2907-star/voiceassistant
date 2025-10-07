import { state } from './ui.js';

const marketing = {
  placements: `Our AI & ML students consistently land offers with top recruiters and a strong overall placement rate. We’ll walk you through preparation, internships, and projects to stand out.`,
  labs: `Modern labs and hands‑on projects help you build real‑world skills—exactly what recruiters love.`,
};

const brief = {
  greet: `Hi! I’m here to help with admissions, placements, fees, scholarships, and campus navigation. What would you like to explore?`,
  admissions: `Admissions are merit‑based. If you’re coming via KCET/JEE or management quota, I’ll guide you through eligibility and documents. Ready to begin the checklist?`,
  fees: `Fees vary by quota and year. I’ll outline tuition, hostel, and any one‑time charges, plus loan guidance. Want the breakdown now?`,
  placements: `We’re proud of our placement performance with strong recruiter interest. Want to see roles and salary trends?`,
  scholarship: `There are merit and need‑based scholarships and we assist with education loans. Shall I check your eligibility inputs?`,
  staff: `You can browse HOD, professors, and their areas of expertise. Want to open the Staff panel?`,
  events: `Plenty of workshops, tech talks, and cultural fests. I can show what’s upcoming.`,
  nav: `I can guide you to washroom, canteen, prayer room, sports facilities, accounts, admissions office, HOD cabin, library, or hostels. Which one?`,
  goodbye: `Happy to help! Before you go, shall I share the admissions checklist?`,
  free: `Got it. Quick note: our AI & ML department stands out for hands‑on learning and placement support. What should we open—Admissions, Staff, Events, or Navigation?`,
};

export function pivot(intent, text){
  switch(intent){
    case 'greet': return brief.greet;
    case 'admissions': return brief.admissions + ' ' + marketing.labs;
    case 'fees': return brief.fees;
    case 'placements': return brief.placements + ' ' + marketing.labs;
    case 'scholarship': return brief.scholarship;
    case 'staff': return brief.staff;
    case 'events': return brief.events;
    case 'nav': return brief.nav;
    case 'goodbye': return brief.goodbye;
    case 'lang-hi': return 'नमस्ते! मैं हिंदी में मदद कर सकती हूँ। आप क्या जानना चाहेंगे?';
    case 'lang-kn': return 'ನಮಸ್ಕಾರ! ನಾನು ಕನ್ನಡದಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಹುದು. ಏನು ತಿಳಿಯಬೇಕು?';
    case 'lang-ta': return 'வணக்கம்! தமிழில் உதவி செய்யலாம். என்ன தெரிந்து கொள்ள விரும்புகிறீர்கள்?';
    case 'lang-te': return 'నమస్కారం! నేను తెలుగులో సహాయం చేయగలను. ఏమి తెలుసుకోవాలని ఉంది?';
    default: return brief.free;
  }
}
