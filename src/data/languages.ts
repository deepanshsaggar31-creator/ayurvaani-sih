import { LanguageCode } from '../types';

export interface LanguageMeta {
  code: LanguageCode;
  nameEn: string;
  nameNative: string;
  scriptSample: string;
  greeting: string;
  kioskPrompt: string;
}

export const INDIAN_LANGUAGES: LanguageMeta[] = [
  {
    code: 'en',
    nameEn: 'English',
    nameNative: 'English',
    scriptSample: 'Welcome',
    greeting: 'Welcome to AYURVAANI',
    kioskPrompt: 'Please select your preferred language to proceed with OPD check-in.',
  },
  {
    code: 'hi',
    nameEn: 'Hindi',
    nameNative: 'हिन्दी',
    scriptSample: 'नमस्ते',
    greeting: 'आयुर्वाणी में आपका स्वागत है',
    kioskPrompt: 'ओपीडी पंजीकरण जारी रखने के लिए कृपया अपनी पसंदीदा भाषा चुनें।',
  },
  {
    code: 'ta',
    nameEn: 'Tamil',
    nameNative: 'தமிழ்',
    scriptSample: 'வணக்கம்',
    greeting: 'ஆயுர்வாணிக்கு வரவேற்கிறோம்',
    kioskPrompt: 'பதிவைத் தொடர உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்.',
  },
  {
    code: 'te',
    nameEn: 'Telugu',
    nameNative: 'తెలుగు',
    scriptSample: 'నమస్కారం',
    greeting: 'ఆయుర్వాణికి స్వాగతం',
    kioskPrompt: 'ఓపీడీ నమోదు కోసం దయచేసి మీ ప్రాధాన్య భాషను ఎంచుకోండి.',
  },
  {
    code: 'bn',
    nameEn: 'Bengali',
    nameNative: 'বাংলা',
    scriptSample: 'নমস্কার',
    greeting: 'আয়ুর্বাণীতে আপনাকে স্বাগতম',
    kioskPrompt: 'ওপিডি নিবন্ধনের জন্য আপনার পছন্দের ভাষা নির্বাচন করুন।',
  },
  {
    code: 'mr',
    nameEn: 'Marathi',
    nameNative: 'मराठी',
    scriptSample: 'नमस्कार',
    greeting: 'आयुर्वाणी मध्ये आपले स्वागत आहे',
    kioskPrompt: 'ओपीडी नोंदणीसाठी कृपया आपली पसंतीची भाषा निवडा.',
  },
  {
    code: 'kn',
    nameEn: 'Kannada',
    nameNative: 'ಕನ್ನಡ',
    scriptSample: 'ನಮಸ್ಕಾರ',
    greeting: 'ಆಯುರ್ವಾಣಿಗೆ ಸುಸ್ವಾಗತ',
    kioskPrompt: 'ಒಪಿಡಿ ನೋಂದಣಿಗಾಗಿ ದಯವಿಟ್ಟು ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  },
  {
    code: 'gu',
    nameEn: 'Gujarati',
    nameNative: 'ગુજરાતી',
    scriptSample: 'નમસ્તે',
    greeting: 'આયુર્વાણી માં આપનું સ્વાગત છે',
    kioskPrompt: 'ઓપીડી નોંધણી માટે કૃપા કરીને તમારી પસંદગીની ભાષા પસંદ કરો.',
  },
];
