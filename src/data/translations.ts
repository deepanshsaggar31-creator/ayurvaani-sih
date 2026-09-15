import { LanguageCode } from '../types';

export interface TranslationDictionary {
  institutionTitle: string;
  institutionSubtitle: string;
  kioskBadge: string;
  emergencyBtn: string;
  emergencyDesc: string;
  audioGuideOn: string;
  audioGuideOff: string;
  fontSizeBtn: string;
  highContrastBtn: string;
  
  // Navigation
  step1Title: string;
  step2Title: string;
  step3Title: string;
  step4Title: string;
  
  // Step 1: Identification & Consent
  step1Heading: string;
  step1Subheading: string;
  optionScanQr: string;
  optionScanQrDesc: string;
  optionEnterAbha: string;
  optionEnterAbhaDesc: string;
  optionWalkIn: string;
  optionWalkInDesc: string;
  
  scanQrPrompt: string;
  scanQrHelp: string;
  simulatedQrDetected: string;
  
  abhaKeypadTitle: string;
  abhaKeypadPlaceholder: string;
  keypadClear: string;
  keypadDelete: string;
  keypadSubmit: string;
  
  walkinNameLabel: string;
  walkinAgeLabel: string;
  walkinGenderLabel: string;
  walkinPhoneLabel: string;
  genderMale: string;
  genderFemale: string;
  genderOther: string;
  
  consentHeading: string;
  consentPoint1: string;
  consentPoint2: string;
  consentPoint3: string;
  listenConsentBtn: string;
  consentToggleLabel: string;
  proceedBtn: string;
  backBtn: string;

  // Step 2: Intake
  step2Heading: string;
  step2Subheading: string;
  modeAllopathy: string;
  modeAyush: string;
  modeAllopathyDesc: string;
  modeAyushDesc: string;
  aiPromptText: string;
  tapToSpeak: string;
  listeningNow: string;
  quickTapHeading: string;
  severityLabel: string;
  durationLabel: string;
  ayushPrakritiLabel: string;
  ayushAgniLabel: string;
  ayushKoshthaLabel: string;
  socratesSiteLabel: string;
  socratesOnsetLabel: string;
  socratesPainTypeLabel: string;

  // Step 3: OCR
  step3Heading: string;
  step3Subheading: string;
  scannerPrompt: string;
  scannerCameraActive: string;
  orUploadFile: string;
  loadSampleRx: string;
  ocrDetectedHeading: string;
  ocrConfidence: string;
  verifiedBadge: string;
  skipStepBtn: string;

  // Step 4: Token
  step4Heading: string;
  step4Subheading: string;
  tokenCardTitle: string;
  assignedRoom: string;
  estimatedWait: string;
  patientsInQueue: string;
  directionsTitle: string;
  printTokenBtn: string;
  tokenPrintedMsg: string;
  smsReceiptSent: string;
  dpdpNotice: string;
  finishWipeBtn: string;
}

const enDict: TranslationDictionary = {
  institutionTitle: 'All India Institute of Ayurveda',
    institutionSubtitle: 'Central OPD Self-Service Intake Kiosk',
    kioskBadge: 'Terminal #04 • Ground Floor Atrium',
    emergencyBtn: 'EMERGENCY SOS',
    emergencyDesc: 'Press for immediate nurse or crash cart assistance',
    audioGuideOn: 'Audio Voice: ON',
    audioGuideOff: 'Audio Voice: OFF',
    fontSizeBtn: 'Text Size',
    highContrastBtn: 'High Contrast',
    
    step1Title: '1. Identification & Consent',
    step2Title: '2. Clinical Intake',
    step3Title: '3. Prescription OCR',
    step4Title: '4. OPD Token',

    step1Heading: 'Patient Identification & ABDM Consent',
    step1Subheading: 'Choose your registration method below. Touch anywhere on the large cards.',
    optionScanQr: 'Scan ABHA QR Code',
    optionScanQrDesc: 'Hold your Ayushman Bharat Health Card or Arogya Setu QR to the scanner',
    optionEnterAbha: 'Enter ABHA Number / ID',
    optionEnterAbhaDesc: 'Type your 14-digit ABHA or Aadhaar-linked registered phone number',
    optionWalkIn: 'Walk-in / Fast Registration',
    optionWalkInDesc: 'No ABHA card? Quickly enter name and age to create a temporary hospital pass',

    scanQrPrompt: 'Position your ABHA QR code within the optical scanner window below',
    scanQrHelp: 'You can also tap "Simulate Successful QR Scan" for testing',
    simulatedQrDetected: 'ABHA Record Verified & Linked via ABDM Gateway!',

    abhaKeypadTitle: 'Enter 14-Digit ABHA Number',
    abhaKeypadPlaceholder: 'e.g. 14-8921-4402-9104',
    keypadClear: 'Clear',
    keypadDelete: 'Delete',
    keypadSubmit: 'Confirm ABHA ID',

    walkinNameLabel: 'Patient Full Name',
    walkinAgeLabel: 'Age (Years)',
    walkinGenderLabel: 'Gender',
    walkinPhoneLabel: 'Mobile Phone Number',
    genderMale: 'Male (पुरुष)',
    genderFemale: 'Female (महिला)',
    genderOther: 'Other (अन्य)',

    consentHeading: 'ABDM Health Records & DPDP Act 2023 Consent',
    consentPoint1: 'Purpose Limitation: Your data will be strictly utilized for today\'s OPD triage & physician review.',
    consentPoint2: 'DPDP Rights: In accordance with Digital Personal Data Protection Act 2023, temporary kiosk session data is cleared immediately upon finishing.',
    consentPoint3: 'ABDM Interoperability: Health records will be safely linked to your ABHA health locker with full encryption.',
    listenConsentBtn: 'Listen to Consent Terms',
    consentToggleLabel: 'I give voluntary consent to share demographic & clinical data for this OPD consultation under ABDM & DPDP Act.',
    proceedBtn: 'Next Step',
    backBtn: 'Back',

    step2Heading: 'Symptom & Health Intake',
    step2Subheading: 'Speak your symptoms naturally into the microphone or tap the large cards below.',
    modeAllopathy: 'Allopathy (Modern Medicine)',
    modeAyush: 'AYUSH (Ayurvedic Clinical Triad)',
    modeAllopathyDesc: 'Standard triage using SOCRATES acute/chronic pain framework',
    modeAyushDesc: 'Ayurvedic assessment of Prakriti, Agni (Digestive Fire) & Koshtha',
    aiPromptText: 'Namaste. Please tell us what problem or discomfort brings you to the hospital today.',
    tapToSpeak: 'Tap to Speak',
    listeningNow: 'Listening... Speak clearly in Hindi, English, or your mother tongue.',
    quickTapHeading: 'Quick Touch Selection (Tap your affected body area):',
    severityLabel: 'Discomfort / Pain Level:',
    durationLabel: 'How long have you had this issue?',
    ayushPrakritiLabel: 'Ayurvedic Constitution (Prakriti Tendency):',
    ayushAgniLabel: 'Digestive Fire State (Jatharagni):',
    ayushKoshthaLabel: 'Bowel / Digestion Habit (Koshtha):',
    socratesSiteLabel: 'Primary Location of Concern:',
    socratesOnsetLabel: 'How did it start?',
    socratesPainTypeLabel: 'Nature of Discomfort:',

    step3Heading: 'Prescription & Report Scanner',
    step3Subheading: 'Place any previous doctor prescriptions or lab test reports on the kiosk glass scanner.',
    scannerPrompt: 'Align paper document flat against the scanner glass or upload file',
    scannerCameraActive: 'Optical OCR Scanner Active',
    orUploadFile: 'Or drag & drop / upload prescription image',
    loadSampleRx: 'Load Sample Hospital Prescription',
    ocrDetectedHeading: 'Extracted Medical Insights (Edge AI OCR):',
    ocrConfidence: 'Confidence Score',
    verifiedBadge: 'OCR Extracted',
    skipStepBtn: 'Skip Scanner (No Previous Documents)',

    step4Heading: 'OPD Token Generated Successfully!',
    step4Subheading: 'Your triage routing is complete. Take your token receipt and proceed to the designated room.',
    tokenCardTitle: 'Official Hospital OPD Token',
    assignedRoom: 'Consultation Room',
    estimatedWait: 'Estimated Wait Time',
    patientsInQueue: 'Patients Ahead of You',
    directionsTitle: 'Wayfinding Directions from this Kiosk',
    printTokenBtn: 'Print Physical Paper Slip',
    tokenPrintedMsg: 'Paper slip dispensed! Please collect from the tray below.',
    smsReceiptSent: 'Digital Token and Room Directions dispatched via SMS to your registered phone.',
    dpdpNotice: 'DPDP Security: This terminal will auto-wipe all patient session records in 60 seconds.',
  finishWipeBtn: 'Finish Session & Wipe Temporary Data',
};

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: enDict,

  hi: {
    institutionTitle: 'अखिल भारतीय आयुर्वेद संस्थान',
    institutionSubtitle: 'केंद्रीय ओपीडी स्व-सेवा पंजीकरण कियोस्क',
    kioskBadge: 'टर्मिनल #04 • भूतल मुख्य द्वार',
    emergencyBtn: 'आपातकालीन सहायता (SOS)',
    emergencyDesc: 'तुरंत नर्स या स्ट्रेचर सहायता के लिए दबाएं',
    audioGuideOn: 'आवाज सहायता: चालू',
    audioGuideOff: 'आवाज सहायता: बंद',
    fontSizeBtn: 'अक्षर आकार',
    highContrastBtn: 'उच्च कंट्रास्ट',

    step1Title: '1. पहचान एवं सहमति',
    step2Title: '2. लक्षण विवरण',
    step3Title: '3. पर्ची स्कैनर',
    step4Title: '4. ओपीडी टोकन',

    step1Heading: 'मरीज की पहचान एवं आभा (ABDM) सहमति',
    step1Subheading: 'कृपया नीचे दिए गए बड़े विकल्पों में से किसी एक को छुएं।',
    optionScanQr: 'आभा क्यूआर (ABHA QR) स्कैन करें',
    optionScanQrDesc: 'अपने आयुष्मान भारत कार्ड या आरोग्य सेतु क्यूआर को स्कैनर के सामने रखें',
    optionEnterAbha: 'आभा संख्या दर्ज करें',
    optionEnterAbhaDesc: 'अपना 14 अंकों का आभा नंबर या आधार से जुड़ा मोबाइल नंबर डालें',
    optionWalkIn: 'नया / सीधा पंजीकरण',
    optionWalkInDesc: 'आभा कार्ड नहीं है? केवल अपना नाम और उम्र दर्ज करके तुरंत पर्ची पाएं',

    scanQrPrompt: 'कृपया अपना आभा क्यूआर कोड नीचे दिए गए कैमरे के सामने रखें',
    scanQrHelp: 'परीक्षण के लिए आप "डेमो क्यूआर स्कैन करें" पर भी दबा सकते हैं',
    simulatedQrDetected: 'आभा रिकॉर्ड सत्यापित एवं सुरक्षित रूप से जुड़ा!',

    abhaKeypadTitle: '14 अंकों की आभा संख्या दर्ज करें',
    abhaKeypadPlaceholder: 'जैसे: 14-8921-4402-9104',
    keypadClear: 'साफ करें',
    keypadDelete: 'हटाएं',
    keypadSubmit: 'आभा आईडी पुष्टि करें',

    walkinNameLabel: 'मरीज का पूरा नाम',
    walkinAgeLabel: 'उम्र (वर्ष)',
    walkinGenderLabel: 'लिंग',
    walkinPhoneLabel: 'मोबाइल फोन नंबर',
    genderMale: 'पुरुष (Male)',
    genderFemale: 'महिला (Female)',
    genderOther: 'अन्य (Other)',

    consentHeading: 'आभा स्वास्थ्य रिकॉर्ड और डेटा सुरक्षा (DPDP 2023) सहमति',
    consentPoint1: 'उद्देश्य सीमा: आपका विवरण केवल आज के ओपीडी परामर्श और डॉक्टर के अवलोकन के लिए उपयोग होगा।',
    consentPoint2: 'गोपनीयता सुरक्षा: नए डिजिटल डेटा संरक्षण कानून (DPDP 2023) के तहत सत्र समाप्त होते ही कियोस्क से डेटा मिटा दिया जाएगा।',
    consentPoint3: 'स्वास्थ्य लॉकर: आपकी सहमति से यह रिकॉर्ड आपके आभा खाते में पूर्ण सुरक्षा के साथ सुरक्षित रहेगा।',
    listenConsentBtn: 'सहमति नियम सुनें (Audio)',
    consentToggleLabel: 'मैं आज के परामर्श हेतु अपनी जानकारी साझा करने के लिए अपनी स्वेच्छा से सहमति देता/देती हूँ।',
    proceedBtn: 'आगे बढ़ें',
    backBtn: 'पीछे जाएं',

    step2Heading: 'लक्षण एवं परेशानी का विवरण',
    step2Subheading: 'माइक का बटन दबाकर बोलें या नीचे दिए गए चित्रों को छूकर बताएं।',
    modeAllopathy: 'एलोपैथी (सामान्य चिकित्सा)',
    modeAyush: 'आयुष (आयुर्वेद निदान प्रणाली)',
    modeAllopathyDesc: 'सोक्रेट्स (SOCRATES) चिकित्सा मानक पर आधारित लक्षण जांच',
    modeAyushDesc: 'प्रकृति, जठराग्नि और कोष्ठ (पाचन एवं पेट) का आयुर्वेदिक मूल्यांकन',
    aiPromptText: 'नमस्ते! कृपया बताएं आपको शरीर में कहाँ तकलीफ है और यह कब से शुरू हुई?',
    tapToSpeak: 'बोलने के लिए दबाएं',
    listeningNow: 'हम सुन रहे हैं... कृपया स्पष्ट रूप से बोलें...',
    quickTapHeading: 'जल्दी चुनने के लिए चित्र पर छुएं:',
    severityLabel: 'दर्द या परेशानी कितनी तेज है:',
    durationLabel: 'यह समस्या कितने दिनों से है?',
    ayushPrakritiLabel: 'दोष व प्रकृति लक्षण:',
    ayushAgniLabel: 'जठराग्नि (भूख एवं पाचन स्थिति):',
    ayushKoshthaLabel: 'कोष्ठ (पेट साफ होने की स्थिति):',
    socratesSiteLabel: 'दर्द या समस्या का मुख्य स्थान:',
    socratesOnsetLabel: 'दर्द कैसे शुरू हुआ?',
    socratesPainTypeLabel: 'दर्द का प्रकार:',

    step3Heading: 'पिछली पर्ची या जांच रिपोर्ट स्कैन करें',
    step3Subheading: 'यदि आपके पास पुरानी डॉक्टर की पर्ची या खून की जांच रिपोर्ट है, तो स्कैनर पर रखें।',
    scannerPrompt: 'कागज़ को स्कैनर के शीशे पर सीधा रखें',
    scannerCameraActive: 'दस्तावेज़ स्कैनर चालू है',
    orUploadFile: 'या पर्ची की फोटो खींचें / अपलोड करें',
    loadSampleRx: 'नमूना अस्पताल पर्ची देखें',
    ocrDetectedHeading: 'स्कैनर द्वारा पहचानी गई दवाइयां और लक्षण (OCR):',
    ocrConfidence: 'सटीकता स्कोर',
    verifiedBadge: 'सत्यापित विवरण',
    skipStepBtn: 'पर्ची नहीं है (आगे बढ़ें)',

    step4Heading: 'ओपीडी टोकन नंबर तैयार है!',
    step4Subheading: 'आपका परामर्श कक्ष तय हो गया है। कृपया पर्ची लेकर निर्दिष्ट कमरे में जाएं।',
    tokenCardTitle: 'अखिल भारतीय आयुर्वेद संस्थान - ओपीडी टोकन',
    assignedRoom: 'परामर्श कक्ष संख्या',
    estimatedWait: 'अनुमानित प्रतीक्षा समय',
    patientsInQueue: 'आपसे पहले मरीज',
    directionsTitle: 'इस कियोस्क से रास्ते का निर्देश',
    printTokenBtn: 'कागज़ की पर्ची निकालें (Print)',
    tokenPrintedMsg: 'कागज़ की पर्ची छप चुकी है! नीचे दिए गए ट्रे से निकाल लें।',
    smsReceiptSent: 'टोकन विवरण और कमरे की जानकारी आपके मोबाइल पर एसएमएस द्वारा भेज दी गई है।',
    dpdpNotice: 'सुरक्षा सूचना: आपकी निजता की सुरक्षा के लिए 60 सेकंड में यह कियोस्क खाली हो जाएगा।',
    finishWipeBtn: 'सत्र समाप्त करें और डेटा मिटाएं',
  },

  ta: {
    institutionTitle: 'அகில இந்திய ஆயுர்வேத நிறுவனம்',
    institutionSubtitle: 'OPD சுயசேவை பதிவு மையம்',
    kioskBadge: 'முனையம் #04 • தரைத்தளம்',
    emergencyBtn: 'அவசர உதவி (SOS)',
    emergencyDesc: 'உடனடி செவிலியர் உதவிக்கு அழுத்தவும்',
    audioGuideOn: 'ஒலி வழிகாட்டி: ஆன்',
    audioGuideOff: 'ஒலி வழிகாட்டி: ஆஃப்',
    fontSizeBtn: 'எழுத்து அளவு',
    highContrastBtn: 'உயர் மாறுபாடு',

    step1Title: '1. அடையாளம் மற்றும் ஒப்புதல்',
    step2Title: '2. நோய் விவரங்கள்',
    step3Title: '3. மருந்து சீட்டு ஸ்கேனர்',
    step4Title: '4. OPD டோக்கன்',

    step1Heading: 'நோயாளி அடையாளம் மற்றும் ஒப்புதல்',
    step1Subheading: 'கீழே உள்ள விருப்பங்களில் ஒன்றைத் தொட்டுத் தேர்ந்தெடுக்கவும்.',
    optionScanQr: 'ஆபா (ABHA) QR ஸ்கேன்',
    optionScanQrDesc: 'உங்கள் ஆயுஷ்மான் பாரத் அட்டையை ஸ்கேனர் முன் வைக்கவும்',
    optionEnterAbha: 'ஆபா எண் உள்ளிடவும்',
    optionEnterAbhaDesc: 'உங்கள் 14 இலக்க ஆபா எண்ணைத் தட்டச்சு செய்யவும்',
    optionWalkIn: 'நேரடி புதிய பதிவு',
    optionWalkInDesc: 'ஆபா அட்டை இல்லையா? பெயர் மற்றும் வயதை பதிவு செய்து டோக்கன் பெறவும்',

    scanQrPrompt: 'உங்கள் QR குறியீட்டை கேமரா முன் காட்டவும்',
    scanQrHelp: 'சோதனைக்கு "மாதிரி QR ஸ்கேன்" அழுத்தலாம்',
    simulatedQrDetected: 'ஆபா பதிவு சரிபார்க்கப்பட்டது!',

    abhaKeypadTitle: '14 இலக்க ஆபா எண்ணை உள்ளிடவும்',
    abhaKeypadPlaceholder: 'எ.கா: 14-8921-4402-9104',
    keypadClear: 'அழி',
    keypadDelete: 'நீக்கு',
    keypadSubmit: 'உறுதி செய்',

    walkinNameLabel: 'முழு பெயர்',
    walkinAgeLabel: 'வயது',
    walkinGenderLabel: 'பாலினம்',
    walkinPhoneLabel: 'கைபேசி எண்',
    genderMale: 'ஆண்',
    genderFemale: 'பெண்',
    genderOther: 'மற்றவை',

    consentHeading: 'ABDM மற்றும் தரவு பாதுகாப்பு சட்டம் 2023 ஒப்புதல்',
    consentPoint1: 'நோக்கம்: உங்கள் தகவல் இன்றைய மருத்துவ ஆலோசனைக்கு மட்டுமே பயன்படுத்தப்படும்.',
    consentPoint2: 'பாதுகாப்பு: அமர்வு முடிந்தவுடன் தரவு தானாகவே அழிக்கப்படும்.',
    consentPoint3: 'ஆரோக்கிய பெட்டகம்: உங்கள் அனுமதியுடன் மட்டுமே தகவல்கள் பாதுகாக்கப்படும்.',
    listenConsentBtn: 'விதிமுறைகளைக் கேளுங்கள்',
    consentToggleLabel: 'இன்றைய மருத்துவ ஆலோசனைக்கு என் விவரங்களை பகிர மனமுவந்து ஒப்புக்கொள்கிறேன்.',
    proceedBtn: 'அடுத்து',
    backBtn: 'பின்செல்',

    step2Heading: 'உடல் உபாதைகள் விவரம்',
    step2Subheading: 'பேச மைக்ரோஃபோனைத் தொடவும் அல்லது கீழே உள்ள படங்களைத் தொடவும்.',
    modeAllopathy: 'அலோபதி (பொது மருத்துவம்)',
    modeAyush: 'ஆயுஷ் (ஆயுர்வேதம்)',
    modeAllopathyDesc: 'வழக்கமான மருத்துவப் பரிசோதனை முறை',
    modeAyushDesc: 'பிரகிருதி மற்றும் செரிமானத் தீ (அக்னி) ஆய்வு',
    aiPromptText: 'வணக்கம். இன்று உங்களுக்கு உடலில் என்ன உபாதை உள்ளது?',
    tapToSpeak: 'பேச தொடவும்',
    listeningNow: 'கேட்கிறது... தெளிவாகப் பேசவும்...',
    quickTapHeading: 'விரைவு தொடுதல் தேர்வு:',
    severityLabel: 'வலியின் அளவு:',
    durationLabel: 'எத்தனை நாட்களாக உள்ளது?',
    ayushPrakritiLabel: 'தோஷம் மற்றும் பிரகிருதி:',
    ayushAgniLabel: 'ஜடராக்னி (செரிமானம்):',
    ayushKoshthaLabel: 'கோஷ்டம் (மலம் வெளியேற்றம்):',
    socratesSiteLabel: 'பாதிக்கப்பட்ட பகுதி:',
    socratesOnsetLabel: 'எப்போது தொடங்கியது?',
    socratesPainTypeLabel: 'வலியின் தன்மை:',

    step3Heading: 'பழைய மருந்து சீட்டு ஸ்கேனர்',
    step3Subheading: 'முந்தைய மருத்துவ சீட்டு அல்லது இரத்தப் பரிசோதனை அறிக்கையை ஸ்கேனரில் வைக்கவும்.',
    scannerPrompt: 'காகிதத்தை ஸ்கேனர் கண்ணாடி மீது வைக்கவும்',
    scannerCameraActive: 'ஆவண ஸ்கேனர் இயங்குகிறது',
    orUploadFile: 'அல்லது புகைப்படத்தைப் பதிவேற்றவும்',
    loadSampleRx: 'மாதிரி மருந்து சீட்டு ஏற்றவும்',
    ocrDetectedHeading: 'ஸ்கேன் செய்யப்பட்ட மருந்துகள் மற்றும் தகவல்கள்:',
    ocrConfidence: 'நம்பகத்தன்மை',
    verifiedBadge: 'சரிபார்க்கப்பட்டது',
    skipStepBtn: 'சீட்டு இல்லை (தவிர்)',

    step4Heading: 'OPD டோக்கன் தயாராகிவிட்டது!',
    step4Subheading: 'உங்கள் அறை ஒதுக்கப்பட்டுள்ளது. சீட்டை எடுத்துக்கொண்டு செல்லவும்.',
    tokenCardTitle: 'மருத்துவமனை OPD டோக்கன்',
    assignedRoom: 'பரிசோதனை அறை எண்',
    estimatedWait: 'காத்திருப்பு நேரம்',
    patientsInQueue: 'முன்னால் உள்ள நோயாளிகள்',
    directionsTitle: 'இங்கிருந்து செல்லும் வழி',
    printTokenBtn: 'டோக்கன் அச்சிடு',
    tokenPrintedMsg: 'காகித டோக்கன் வந்துவிட்டது! எடுத்துக்கொள்ளவும்.',
    smsReceiptSent: 'உங்கள் மொபைல் எண்ணிற்கு SMS அனுப்பப்பட்டுள்ளது.',
    dpdpNotice: 'பாதுகாப்பு: 60 வினாடிகளில் இந்த முனையம் தானாகவே தயாராகும்.',
    finishWipeBtn: 'அமர்வை முடித்து தரவை அழிக்கவும்',
  },

  bn: {
    institutionTitle: 'অল ইন্ডিয়া ইনস্টিটিউট অফ আয়ুর্বেদ',
    institutionSubtitle: 'ওপিডি সেল্ফ-সার্ভিস ইনটেক কিওস্ক',
    kioskBadge: 'টার্মিনাল #০৪ • নিচতলা প্রধান লবি',
    emergencyBtn: 'জরুরি সাহায্য (SOS)',
    emergencyDesc: 'তাৎক্ষণিক নার্স বা স্ট্রেচারের জন্য চাপুন',
    audioGuideOn: 'ভয়েস গাইড: চালু',
    audioGuideOff: 'ভয়েস গাইড: বন্ধ',
    fontSizeBtn: 'হরফের আকার',
    highContrastBtn: 'উচ্চ কনট্রাস্ট',

    step1Title: '১. পরিচয় ও সম্মতি',
    step2Title: '২. স্বাস্থ্য লক্ষণ',
    step3Title: '৩. প্রেসক্রিপশন স্ক্যানার',
    step4Title: '৪. ওপিডি টোকেন',

    step1Heading: 'রোগীর পরিচয় ও আভা (ABDM) সম্মতি',
    step1Subheading: 'নিচের বড় বিকল্পগুলো থেকে যেকোনো একটি স্পর্শ করুন।',
    optionScanQr: 'আভা কিউআর (ABHA QR) স্ক্যান',
    optionScanQrDesc: 'আপনার আয়ুষ্মান ভারত কার্ড বা আরোগ্য সেতু কিউআর স্ক্যানারের সামনে ধরুন',
    optionEnterAbha: 'আভা নম্বর দিন',
    optionEnterAbhaDesc: 'আপনার ১৪ ডিজিটের আভা নম্বর বা আধার যুক্ত মোবাইল নম্বর লিখুন',
    optionWalkIn: 'নতুন / সরাসরি নিবন্ধন',
    optionWalkInDesc: 'আভা কার্ড নেই? শুধু নাম ও বয়স লিখে তাৎক্ষণিক টিকিট নিন',

    scanQrPrompt: 'আপনার কিউআর কোডটি ক্যামেরার সামনে রাখুন',
    scanQrHelp: 'পরীক্ষার জন্য "ডেমো কিউআর স্ক্যান" চাপতে পারেন',
    simulatedQrDetected: 'আভা রেকর্ড সফলভাবে যাচাই করা হয়েছে!',

    abhaKeypadTitle: '১৪ অঙ্কের আভা নম্বর লিখুন',
    abhaKeypadPlaceholder: 'যেমন: 14-8921-4402-9104',
    keypadClear: 'মুছুন',
    keypadDelete: 'বাতিল',
    keypadSubmit: 'নিশ্চিত করুন',

    walkinNameLabel: 'রোগীর পুরো নাম',
    walkinAgeLabel: 'বয়স (বছর)',
    walkinGenderLabel: 'লিঙ্গ',
    walkinPhoneLabel: 'মোবাইল নম্বর',
    genderMale: 'পুরুষ',
    genderFemale: 'মহিলা',
    genderOther: 'অন্যান্য',

    consentHeading: 'আভা স্বাস্থ্য তথ্য ও ডেটা সুরক্ষা (DPDP 2023) সম্মতি',
    consentPoint1: 'উদ্দেশ্য: আপনার তথ্য শুধুমাত্র আজকের ওপিডি ডাক্তার পরামর্শের জন্য ব্যবহৃত হবে।',
    consentPoint2: 'নিরাপত্তা: সেশন শেষ হওয়ার সাথে সাথে কিওস্ক থেকে সমস্ত তথ্য মুছে যাবে।',
    consentPoint3: 'ডিজিটাল লকার: আপনার স্বাস্থ্য লকারে তথ্য সুরক্ষিতভাবে সংরক্ষিত থাকবে।',
    listenConsentBtn: 'সম্মতি শুনুন (Audio)',
    consentToggleLabel: 'আমি চিকিৎসার সুবিধার্থে আমার তথ্য প্রকাশে সম্মতি প্রদান করছি।',
    proceedBtn: 'পরবর্তী ধাপ',
    backBtn: 'পিছনে যান',

    step2Heading: 'উপসর্গ ও শারীরিক সমস্যার বিবরণ',
    step2Subheading: 'মাইক্রোফোনে কথা বলুন অথবা নিচের ছবি স্পর্শ করে নির্বাচন করুন।',
    modeAllopathy: 'অ্যালোপ্যাথি (সাধারণ চিকিৎসা)',
    modeAyush: 'আয়ুশ (আয়ুর্বেদিক পরীক্ষা)',
    modeAllopathyDesc: 'মানসম্মত লক্ষণ ও তীব্রতা পরীক্ষা',
    modeAyushDesc: 'প্রকৃতি, জঠরাগ্নি ও কোষ্ঠ পরীক্ষা',
    aiPromptText: 'নমস্কার। আজ আপনার শরীরে কী ধরনের সমস্যা হচ্ছে বলুন।',
    tapToSpeak: 'কথা বলতে স্পর্শ করুন',
    listeningNow: 'শুনছি... স্পষ্ট করে কথা বলুন...',
    quickTapHeading: 'দ্রুত স্পর্শ নির্বাচন:',
    severityLabel: 'ব্যথার তীব্রতা:',
    durationLabel: 'কতদিন ধরে এই সমস্যা?',
    ayushPrakritiLabel: 'দোষ ও প্রকৃতি:',
    ayushAgniLabel: 'জঠরাগ্নি (হজম ক্ষমতা):',
    ayushKoshthaLabel: 'কোষ্ঠ (মলত্যাগের স্বভাব):',
    socratesSiteLabel: 'প্রধান আক্রান্ত স্থান:',
    socratesOnsetLabel: 'শুরু কীভাবে হয়েছিল?',
    socratesPainTypeLabel: 'ব্যথার ধরন:',

    step3Heading: 'আগের প্রেসক্রিপশন স্ক্যানার',
    step3Subheading: 'আগের প্রেসক্রিপশন বা রক্ত পরীক্ষার রিপোর্ট থাকলে স্ক্যানারে রাখুন।',
    scannerPrompt: 'কাগজটি স্ক্যানারের কাচের ওপর সমানভাবে রাখুন',
    scannerCameraActive: 'ডকুমেন্ট স্ক্যানার সক্রিয়',
    orUploadFile: 'অথবা ছবি আপলোড করুন',
    loadSampleRx: 'নমুনা প্রেসক্রিপশন লোড করুন',
    ocrDetectedHeading: 'চিহ্নিত ওষুধ ও টেস্ট ফলাফল (OCR):',
    ocrConfidence: 'সঠিকতা',
    verifiedBadge: 'যাচাইকৃত',
    skipStepBtn: 'প্রেসক্রিপশন নেই (এড়িয়ে যান)',

    step4Heading: 'ওপিডি টোকেন প্রস্তুত!',
    step4Subheading: 'আপনার ডাক্তার কক্ষ বরাদ্দ করা হয়েছে। প্রিন্ট স্লিপ নিয়ে নির্দিষ্ট কক্ষে যান।',
    tokenCardTitle: 'হাসপাতাল ওপিডি টোকেন',
    assignedRoom: 'পরামর্শ কক্ষ নম্বর',
    estimatedWait: 'সম্ভাব্য অপেক্ষার সময়',
    patientsInQueue: 'আপনার আগের রোগী',
    directionsTitle: 'এই কিওস্ক থেকে যাওয়ার রাস্তা',
    printTokenBtn: 'কাগজের টিকিট প্রিন্ট করুন',
    tokenPrintedMsg: 'কাগজের টিকিট বের হয়েছে! নিচে ট্রে থেকে সংগ্রহ করুন।',
    smsReceiptSent: 'আপনার মোবাইল নম্বরে এসএমএস পাঠিয়ে দেওয়া হয়েছে।',
    dpdpNotice: 'সুরক্ষা: রোগীর গোপনীয়তা রক্ষার জন্য ৬০ সেকেন্ডের মধ্যে কিওস্ক স্বয়ংক্রিয়ভাবে মুছে যাবে।',
    finishWipeBtn: 'সেশন সমাপ্ত করুন এবং তথ্য মুছুন',
  },

  mr: {
    institutionTitle: 'अखिल भारतीय आयुर्वेद संस्था',
    institutionSubtitle: 'मध्यवर्ती ओपीडी स्वयं-सेवा नोंदणी किऑस्क',
    kioskBadge: 'टर्मिनल #०४ • तळमजला मुख्य प्रवेशद्वार',
    emergencyBtn: 'तातडीची मदत (SOS)',
    emergencyDesc: 'तातडीने परिचारिका किंवा स्ट्रेचर मदतीसाठी दाबा',
    audioGuideOn: 'आवाज मार्गदर्शन: सुरू',
    audioGuideOff: 'आवाज मार्गदर्शन: बंद',
    fontSizeBtn: 'अक्षराचा आकार',
    highContrastBtn: 'हाय कॉन्ट्रास्ट',

    step1Title: '१. ओळख व संमती',
    step2Title: '२. लक्षण माहिती',
    step3Title: '३. प्रिस्क्रिप्शन स्कॅनर',
    step4Title: '४. ओपीडी टोकन',

    step1Heading: 'रुग्ण ओळख आणि आभा (ABDM) संमती',
    step1Subheading: 'खालील मोठ्या पर्यायांपैकी एकावर स्पर्श करा.',
    optionScanQr: 'आभा क्यूआर (ABHA QR) स्कॅन करा',
    optionScanQrDesc: 'तुमचे आयुष्मान भारत कार्ड किंवा आरोग्य सेतू क्यूआर स्कॅनरसमोर धरा',
    optionEnterAbha: 'आभा क्रमांक टाका',
    optionEnterAbhaDesc: 'तुमचा १४ अंकी आभा क्रमांक किंवा आधार जोडलेला फोन नंबर प्रविष्ट करा',
    optionWalkIn: 'थेट नवीन नोंदणी',
    optionWalkInDesc: 'आभा कार्ड नाही? फक्त नाव आणि वय नोंदवून तत्काळ ओपीडी पावती मिळवा',

    scanQrPrompt: 'कृपया तुमचा आभा क्यूआर कोड स्कॅनरसमोर धरा',
    scanQrHelp: 'चाचणीसाठी "डेमो क्यूआर स्कॅन" वर दाबू शकता',
    simulatedQrDetected: 'आभा रेकॉर्ड यशस्वीरित्या पडताळले गेले!',

    abhaKeypadTitle: '१४ अंकी आभा क्रमांक टाका',
    abhaKeypadPlaceholder: 'उदा: 14-8921-4402-9104',
    keypadClear: 'साफ करा',
    keypadDelete: 'खोडा',
    keypadSubmit: 'पुष्टी करा',

    walkinNameLabel: 'रुग्णाचे पूर्ण नाव',
    walkinAgeLabel: 'वय (वर्षे)',
    walkinGenderLabel: 'लिंग',
    walkinPhoneLabel: 'मोबाईल फोन क्रमांक',
    genderMale: 'पुरुष',
    genderFemale: 'महिला',
    genderOther: 'इतर',

    consentHeading: 'आरोग्य माहिती आणि डेटा संरक्षण (DPDP 2023) संमती',
    consentPoint1: 'उद्देश मर्यादा: तुमची माहिती केवळ आजच्या ओपीडी तपासणी आणि डॉक्टरांच्या सल्ल्यासाठी वापरली जाईल.',
    consentPoint2: 'डेटा गोपनीयता: नवीन DPDP 2023 कायद्यानुसार सत्र संपताच किऑस्कमधील माहिती तात्काळ नष्ट केली जाईल.',
    consentPoint3: 'सुरक्षित लॉकर: तुमच्या संमतीने ही माहिती तुमच्या आभा खात्यात सुरक्षित राहील.',
    listenConsentBtn: 'संमती ऐका (Audio)',
    consentToggleLabel: 'मी आजच्या ओपीडी सल्ल्यासाठी माझी माहिती सामायिक करण्यास स्वेच्छेने संमती देतो/देते.',
    proceedBtn: 'पुढे जा',
    backBtn: 'मागे जा',

    step2Heading: 'लक्षणे व आजार तपशील',
    step2Subheading: 'माईक दाबून बोला किंवा खाली दिलेल्या चित्रांवर स्पर्श करा.',
    modeAllopathy: 'ॲलोपॅथी (आधुनिक वैद्यक)',
    modeAyush: 'आयुष (आयुर्वेद निदान)',
    modeAllopathyDesc: 'सोक्रेट्स (SOCRATES) मानकांवर आधारित तपासणी',
    modeAyushDesc: 'प्रकृती, जठराग्नी आणि कोष्ठ (पचनसंस्था) परीक्षण',
    aiPromptText: 'नमस्कार. तुम्हाला शरीरात कुठे आणि काय त्रास होत आहे ते सांगा.',
    tapToSpeak: 'बोलण्यासाठी दाबा',
    listeningNow: 'ऐकत आहोत... कृपया स्पष्ट आवाजात बोला...',
    quickTapHeading: 'झटपट निवडीसाठी चित्रावर स्पर्श करा:',
    severityLabel: 'त्रास किंवा वेदनेची तीव्रता:',
    durationLabel: 'हा त्रास किती दिवसांपासून आहे?',
    ayushPrakritiLabel: 'दोष व प्रकृती लक्षणे:',
    ayushAgniLabel: 'जठराग्नी (भूक व पचन स्थिती):',
    ayushKoshthaLabel: 'कोष्ठ (पोट साफ होण्याची स्थिती):',
    socratesSiteLabel: 'त्रासाचे मुख्य ठिकाण:',
    socratesOnsetLabel: 'कधी आणि कसा सुरू झाला?',
    socratesPainTypeLabel: 'वेदनेचा प्रकार:',

    step3Heading: 'जुनी प्रिस्क्रिप्शन किंवा तपासणी अहवाल स्कॅनर',
    step3Subheading: 'मागील डॉक्टरची चिठ्ठी किंवा रक्ताचा अहवाल स्कॅनरवर ठेवा.',
    scannerPrompt: 'कागद स्कॅनरच्या काचेवर सपाट ठेवा',
    scannerCameraActive: 'दस्तऐवज स्कॅनर चालू आहे',
    orUploadFile: 'किंवा कागदपत्रांचा फोटो अपलोड करा',
    loadSampleRx: 'नमुना चिठ्ठी पाहा',
    ocrDetectedHeading: 'स्कॅनरने ओळखलेली औषधे व लक्षणे (OCR):',
    ocrConfidence: 'अचूकता',
    verifiedBadge: 'सत्यापित माहिती',
    skipStepBtn: 'कागदपत्रे नाहीत (पुढे जा)',

    step4Heading: 'ओपीडी टोकन क्रमांक तयार आहे!',
    step4Subheading: 'तुमची तपासणी खोली निश्चित झाली आहे. कृपया पावती घेऊन खोलीकडे जा.',
    tokenCardTitle: 'अखिल भारतीय आयुर्वेद संस्था - ओपीडी पावती',
    assignedRoom: 'तपासणी खोली क्रमांक',
    estimatedWait: 'अंदाजे प्रतीक्षा वेळ',
    patientsInQueue: 'तुमच्या आधीचे रुग्ण',
    directionsTitle: 'या किऑस्कवरून जाण्याचा मार्ग',
    printTokenBtn: 'कागदी टोकन काढा (Print)',
    tokenPrintedMsg: 'कागदी टोकन छापले गेले आहे! खालून घ्या.',
    smsReceiptSent: 'टोकन तपशील व खोलीची माहिती तुमच्या मोबाईलवर एसएमएस द्वारे पाठवली आहे.',
    dpdpNotice: 'सुरक्षा: रुग्णाच्या गोपनीयतेसाठी ६० सेकंदात हा किऑस्क डेटा स्वयंचलित पुसला जाईल.',
    finishWipeBtn: 'सत्र संपवा व माहिती नष्ट करा',
  },
  te: {
    ...enDict,
    institutionTitle: 'ఆల్ ఇండియా ఇన్స్టిట్యూట్ ఆఫ్ ఆయుర్వేద',
    institutionSubtitle: 'సెంట్రల్ ఓపిడి సెల్ఫ్-సర్వీస్ కియోస్క్',
  },
  kn: {
    ...enDict,
    institutionTitle: 'ಆಲ್ ಇಂಡಿಯಾ ಇನ್ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಆಯುರ್ವೇದ',
    institutionSubtitle: 'ಕೇಂದ್ರ ಒಪಿಡಿ ಸ್ವಯಂ ಸೇವಾ ಕಿಯೋಸ್ಕ್',
  },
  gu: {
    ...enDict,
    institutionTitle: 'ઓલ ઇન્ડિયા ઇન્સ્ટિટ્યૂટ ઓફ આયુર્વેદ',
    institutionSubtitle: 'સેન્ટ્રલ ઓપીડી સેલ્ફ-સર્વિસ કિઓસ્ક',
  },
};

export const SYMPTOM_PRESETS: Array<{
  id: string;
  iconName: string;
  titleEn: string;
  titleHi: string;
  titleTa: string;
  subtitleEn: string;
  subtitleHi: string;
  ayushDosha: string;
}> = [
  {
    id: 'chest',
    iconName: 'HeartPulse',
    titleEn: 'Chest & Breathing',
    titleHi: 'छाती व श्वास',
    titleTa: 'மார்பு மற்றும் சுவாசம்',
    subtitleEn: 'Pain, breathlessness, heaviness',
    subtitleHi: 'दर्द, भारीपन, सांस फूलना',
    ayushDosha: 'Prana Vata / Udan Vata',
  },
  {
    id: 'abdomen',
    iconName: 'Activity',
    titleEn: 'Abdomen & Digestion',
    titleHi: 'पेट व पाचन',
    titleTa: 'வயிறு மற்றும் செரிமானம்',
    subtitleEn: 'Acidity, burning, constipation, cramps',
    subtitleHi: 'एसिडिटी, जलन, कब्ज, मरोड़',
    ayushDosha: 'Pachaka Pitta / Samana Vata',
  },
  {
    id: 'head',
    iconName: 'Brain',
    titleEn: 'Head & Migraine',
    titleHi: 'सिर व चक्कर',
    titleTa: 'தலை மற்றும் ஒற்றைத் தலைவலி',
    subtitleEn: 'Throbbing headache, dizziness, insomnia',
    subtitleHi: 'सिरदर्द, चक्कर आना, अनिद्रा',
    ayushDosha: 'Shiroroga / Vata-Pitta',
  },
  {
    id: 'joints',
    iconName: 'Accessibility',
    titleEn: 'Joints & Back Pain',
    titleHi: 'जोड़ व कमर दर्द',
    titleTa: 'மூட்டு மற்றும் இடுப்பு வலி',
    subtitleEn: 'Arthritis, stiffness, swelling, sciatica',
    subtitleHi: 'गठिया, अकड़न, सूजन, कमर दर्द',
    ayushDosha: 'Sandhivata / Amavata',
  },
  {
    id: 'fever',
    iconName: 'Thermometer',
    titleEn: 'Fever, Cold & Throat',
    titleHi: 'बुखार, खांसी व गला',
    titleTa: 'காய்ச்சல் மற்றும் தொண்டை',
    subtitleEn: 'High temperature, chills, sore throat',
    subtitleHi: 'तेज बुखार, ठंड लगना, गले में खराश',
    ayushDosha: 'Jwara / Kaphaja Pratishyaya',
  },
  {
    id: 'skin',
    iconName: 'Sparkles',
    titleEn: 'Skin & Allergies',
    titleHi: 'त्वचा व खुजली',
    titleTa: 'தோல் மற்றும் ஒவ்வாமை',
    subtitleEn: 'Rashes, eczema, itching, boils',
    subtitleHi: 'चकत्ते, खाज, खुजली, फोड़े',
    ayushDosha: 'Kushtha / Raktaja Pitta',
  },
];
