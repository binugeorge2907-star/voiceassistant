const patterns = [
  { intent: 'greet', re: /\b(hi|hello|hey)\b/i },
  { intent: 'fees', re: /\b(fee|tuition|cost|price)\b/i },
  { intent: 'admissions', re: /\b(admission|apply|application|kcet|jee)\b/i },
  { intent: 'placements', re: /\b(placement|package|recruiter|salary)\b/i },
  { intent: 'scholarship', re: /\b(scholarship|merit|loan|education loan)\b/i },
  { intent: 'nav', re: /\b(washroom|canteen|prayer|sports|accounts|library|hostel|hod)\b/i },
  { intent: 'events', re: /\b(event|workshop|fest|seminar)\b/i },
  { intent: 'staff', re: /\b(hod|professor|faculty|teacher|staff)\b/i },
  { intent: 'goodbye', re: /\b(bye|thanks|thank you)\b/i },
  // language switches
  { intent: 'lang-hi', re: /\b(hindi|हिंदी)\b/i },
  { intent: 'lang-kn', re: /\b(kannada|ಕನ್ನಡ)\b/i },
  { intent: 'lang-ta', re: /\b(tamil|தமிழ்)\b/i },
  { intent: 'lang-te', re: /\b(telugu|తెలుగు)\b/i },
];

export function matchIntent(text){
  for (const p of patterns){ if (p.re.test(text)) return p.intent; }
  return 'free';
}
