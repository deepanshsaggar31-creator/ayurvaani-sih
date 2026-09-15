export interface ConsultationRecord {
  id: string;
  tokenNumber: string;
  name: string;
  age: string;
  gender: string;
  abhaId: string;
  department: string;
  intakeLanguage: string;
  triagePriority: 'Normal (Green)' | 'Priority (Yellow)' | 'Urgent (Red)';
  intakeTimestamp: string;
  waitTime: string;

  // Panel 1: Red-flag & triage alert
  redFlags: {
    title: string;
    description: string;
    severity: 'critical' | 'warning' | 'info';
  }[];

  // Panel 2: Prior Medical Document Timeline
  documents: {
    id: string;
    title: string;
    date: string;
    type: 'Prescription' | 'Lab Report' | 'Imaging / USG' | 'Discharge Card';
    hospital: string;
    doctor: string;
    summary: string;
    previewLines: string[];
    imageSampleType: 'rx' | 'lab' | 'ecg';
  }[];

  // Panel 3: Abnormal Lab Values & Interactions
  abnormalLabs: {
    parameter: string;
    value: string;
    unit: string;
    normalRange: string;
    flag: 'High' | 'Low' | 'Critical';
  }[];

  // Panel 4: AYUSH Assessment (Dashavidha Pariksha)
  ayush: {
    prakriti: string;
    agni: string;
    koshtha: string;
    dhatuDushya: string;
    aharaVihara: string;
    gunaLakshana: string;
    sampraptiSummary: string;
  };

  // Right Column: Editable Clinical Intake & AYUSH Draft
  chiefComplaint: string;
  socrates: {
    site: string;
    onset: string;
    character: string;
    radiation: string;
    associations: string;
    timeCourse: string;
    exacerbatingRelieving: string;
    severity: number;
  };
  hpiDraft: string;
  pastMedicalHistory: string[];
  allergies: {
    allergen: string;
    reaction: string;
    severity: 'Severe' | 'Moderate' | 'Mild';
  }[];
  currentMedications: {
    name: string;
    dose: string;
    frequency: string;
    indication: string;
  }[];
  physicalExamNotes: string;
  doctorPrescriptionNotes: string;
  ayushRxNotes: string;
}

export const MOCK_CONSULTATION_QUEUE: ConsultationRecord[] = [
  {
    id: 'pt-01',
    tokenNumber: 'AYU-18',
    name: 'Rajesh Kumar Sharma',
    age: '54',
    gender: 'Male',
    abhaId: '14-8921-4402-9104',
    department: 'Kaya Chikitsa (Ayurvedic OPD)',
    intakeLanguage: 'हिन्दी (Hindi Voice Intake)',
    triagePriority: 'Priority (Yellow)',
    intakeTimestamp: '10:14 AM IST',
    waitTime: '~6 mins',

    redFlags: [
      {
        title: 'Stage 1 Hypertension on Kiosk BP Scan',
        description: 'Vitals detected: BP 144/92 mmHg, Pulse 86 bpm. Patient reports occasional retrosternal heaviness after heavy meals.',
        severity: 'warning',
      },
      {
        title: 'Drug-Herb Interaction Alert',
        description: 'Self-medicating with Ashwagandha root powder while concurrently prescribed Metformin 500mg (monitor for additive hypoglycaemic effects).',
        severity: 'info',
      },
    ],

    documents: [
      {
        id: 'doc-101',
        title: 'Central Government Health Scheme (CGHS) OPD Slip',
        date: '12 Jan 2024',
        type: 'Prescription',
        hospital: 'Dr. RML Hospital, New Delhi',
        doctor: 'Dr. S. K. Verma (MD Med)',
        summary: 'Tab Metformin 500mg BD, Tab Telmisartan 40mg OD prescribed for metabolic syndrome and hypertension.',
        previewLines: [
          'Rx: Tab. Metformin 500mg 1 tab BD after meals',
          'Tab. Telmisartan 40mg 1 tab OD morning',
          'Advised: Fasting Blood Sugar, Lipid Profile, ECG',
        ],
        imageSampleType: 'rx',
      },
      {
        id: 'doc-102',
        title: 'Biochemistry & HbA1c Pathology Report',
        date: '18 Nov 2023',
        type: 'Lab Report',
        hospital: 'National Reference Lab, Delhi',
        doctor: 'Dr. Neha Malhotra (MD Path)',
        summary: 'Fasting glucose elevated (148 mg/dL). Serum creatinine borderline 1.2 mg/dL.',
        previewLines: [
          'Fasting Plasma Glucose: 148 mg/dL (Ref: 70-99)',
          'HbA1c Glycated Hemoglobin: 7.8% (Target: < 7.0%)',
          'Serum Creatinine: 1.21 mg/dL (Ref: 0.7-1.2)',
        ],
        imageSampleType: 'lab',
      },
      {
        id: 'doc-103',
        title: 'AIIA Panchakarma Assessment Record',
        date: '04 Aug 2023',
        type: 'Discharge Card',
        hospital: 'All India Institute of Ayurveda, Sarita Vihar',
        doctor: 'Dr. V. K. Nambiar (MD Ayu)',
        summary: 'Completed 7-day Abhyanga & Bashpa Swedana for Katigraha (Lumbago). Reported 70% relief.',
        previewLines: [
          'Procedure: Sarvanga Abhyanga with Mahanarayana Taila',
          'Swedana: Nadi Swedana with Dashamoola Kwatha',
          'Outcome: Katishoola significantly relieved; advised Kati Basti if pain recurs',
        ],
        imageSampleType: 'rx',
      },
    ],

    abnormalLabs: [
      {
        parameter: 'HbA1c (Glycated Hb)',
        value: '7.8',
        unit: '%',
        normalRange: '< 6.5%',
        flag: 'High',
      },
      {
        parameter: 'Fasting Blood Sugar',
        value: '148',
        unit: 'mg/dL',
        normalRange: '70 - 99 mg/dL',
        flag: 'High',
      },
      {
        parameter: 'eGFR (Calculated)',
        value: '68',
        unit: 'mL/min/1.73m²',
        normalRange: '> 90 mL/min',
        flag: 'Low',
      },
      {
        parameter: 'Serum Uric Acid',
        value: '7.4',
        unit: 'mg/dL',
        normalRange: '3.4 - 7.0 mg/dL',
        flag: 'High',
      },
    ],

    ayush: {
      prakriti: 'Vata-Pitta (वात-पित्त प्रधान)',
      agni: 'Vishamagni (विषमाग्नि - Irregular Digestion / Gas)',
      koshtha: 'Krura Koshtha (क्रूर कोष्ठ - Tendency to Constipation)',
      dhatuDushya: 'Rasa, Meda & Asthi Dhatu Dushya',
      aharaVihara: 'Excessive spicy & fermented foods (Vidahi Ahara); irregular night sleep (Ratri Jagarana)',
      gunaLakshana: 'Ruksha (Dryness), Ushna (Heat intolerance), Chala (Restlessness)',
      sampraptiSummary: 'Agni mandya leading to Ama accumulation; Vata vitiation lodging in Sandhi and Kostha.',
    },

    chiefComplaint: 'Epigastric bloating and burning retrosternal discomfort after meals for 3 weeks; chronic bilateral knee stiffness in cold weather.',

    socrates: {
      site: 'Epigastrium & Sub-sternal region, radiating upwards to throat',
      onset: 'Gradual onset, worsening over the last 3-4 weeks',
      character: 'Burning discomfort and dull distension with acid reflux',
      radiation: 'Non-radiating to back or left arm (Cardiac ruled low-risk, GI suspect)',
      associations: 'Waterbrash, belching, flatulence; bilateral knee crepitus on climbing stairs',
      timeCourse: 'Occurs typically 45–60 mins post-dinner and on waking',
      exacerbatingRelieving: 'Aggravated by tea, parathas, fasting; partially relieved by warm water',
      severity: 6,
    },

    hpiDraft: '54-year-old male with a 5-year history of Type 2 Diabetes Mellitus and Primary Hypertension presents with complaints of postprandial dyspepsia, sour eructations, and epigastric burning for the past 21 days. He denies dysphagia, black tarry stools, or unintentional weight loss. Concurrently notes bilateral knee stiffness (Janu Sandhigata Vata) aggravated during morning hours.',

    pastMedicalHistory: [
      'Type 2 Diabetes Mellitus (diagnosed 2019) on oral hypoglycaemics',
      'Essential Hypertension (diagnosed 2021) on ACEi/ARB',
      'Bilateral Knee Osteoarthritis (Grade 2 Kellgren-Lawrence)',
      'No prior abdominal or spinal surgeries',
    ],

    allergies: [
      {
        allergen: 'Penicillin / Amoxicillin',
        reaction: 'Generalized urticarial rash and facial pruritus',
        severity: 'Severe',
      },
      {
        allergen: 'NSAIDs (Diclofenac)',
        reaction: 'Severe gastritis & dyspepsia',
        severity: 'Moderate',
      },
    ],

    currentMedications: [
      {
        name: 'Tab. Metformin HCl',
        dose: '500 mg',
        frequency: '1 tab BD (After meals)',
        indication: 'Type 2 Diabetes',
      },
      {
        name: 'Tab. Telmisartan',
        dose: '40 mg',
        frequency: '1 tab OD (Morning)',
        indication: 'Hypertension',
      },
      {
        name: 'Cap. Omeprazole (OTC)',
        dose: '20 mg',
        frequency: '1 cap OD PRN',
        indication: 'Acid Reflux',
      },
      {
        name: 'Ashwagandha Churna (Self)',
        dose: '3 grams',
        frequency: 'OD with warm milk',
        indication: 'Joint weakness & vitality',
      },
    ],

    physicalExamNotes: 'Patient alert, oriented, well-hydrated. BP: 142/90 mmHg, HR: 84 bpm, SpO2: 98% on room air. Abdomen: Soft, non-tender, mild epigastric fullness without organomegaly or rebound. Musculoskeletal: Bilateral knee crepitus (+), no acute joint effusion or erythema. Range of motion intact with terminal flexion discomfort.',

    doctorPrescriptionNotes: '1. Continue Telmisartan 40mg OD and Metformin 500mg BD with regular glycemic monitoring.\n2. Add Tab. Pantoprazole 40mg + Domperidone 30mg SR before breakfast for 14 days.\n3. Request Upper GI Endoscopy if symptoms persist > 4 weeks.\n4. Dietary counselling: low sodium, low glycemic index, avoid late-night heavy meals.',

    ayushRxNotes: '1. Avipattikar Churna: 3g with lukewarm water before meals BD (for Amla Pitta & Agni regulation).\n2. Shankha Bhasma: 250mg with honey post-meals.\n3. Yogaraj Guggulu: 2 tabs BD with Dashamoola Kwatha for Janu Sandhigata Vata.\n4. Ahara Pathya: Takra (buttermilk) processed with roasted jeera; avoid sour, fermented curd at night.',
  },
  {
    id: 'pt-02',
    tokenNumber: 'OPD-24',
    name: 'Sunita Devi',
    age: '42',
    gender: 'Female',
    abhaId: '91-4412-8809-3211',
    department: 'General Medicine & Family Health',
    intakeLanguage: 'English',
    triagePriority: 'Normal (Green)',
    intakeTimestamp: '10:22 AM IST',
    waitTime: '~14 mins',

    redFlags: [],

    documents: [
      {
        id: 'doc-201',
        title: 'Thyroid Function Test & USG Neck',
        date: '02 Feb 2024',
        type: 'Lab Report',
        hospital: 'Max Healthcare, Saket',
        doctor: 'Dr. Amit Trivedi (MD Endo)',
        summary: 'TSH elevated at 9.4 mIU/L. Normal Free T4. Diagnosed with Subclinical Hypothyroidism.',
        previewLines: [
          'Serum TSH (Ultrasensitive): 9.42 mIU/L (Ref: 0.35-4.94)',
          'Free Thyroxine (FT4): 1.08 ng/dL (Ref: 0.70-1.48)',
          'Anti-TPO Antibodies: 142 IU/mL (Positive Hashimoto)',
        ],
        imageSampleType: 'lab',
      },
    ],

    abnormalLabs: [
      {
        parameter: 'Serum TSH',
        value: '9.42',
        unit: 'mIU/L',
        normalRange: '0.35 - 4.94 mIU/L',
        flag: 'High',
      },
      {
        parameter: 'Serum Ferritin',
        value: '18',
        unit: 'ng/mL',
        normalRange: '20 - 200 ng/mL',
        flag: 'Low',
      },
    ],

    ayush: {
      prakriti: 'Kapha-Vata (कफ-वात)',
      agni: 'Mandagni (मन्दाग्नि - Sluggish metabolism & heaviness)',
      koshtha: 'Madhyama Koshtha (मध्यम कोष्ठ)',
      dhatuDushya: 'Rasa and Meda Dhatu Vriddhi',
      aharaVihara: 'Sedentary routine, day-sleeping (Divaswapna), cold water intake',
      gunaLakshana: 'Guru (Heavy), Sheeta (Cold sensitivity), Sandra (Stagnation)',
      sampraptiSummary: 'Kapha vridhi causing Galaganda and Dhatvagni mandya.',
    },

    chiefComplaint: 'Lethargy, unexplained weight gain of 4 kg over 3 months, dry skin, and constant cold intolerance.',

    socrates: {
      site: 'Generalized body weakness, prominent in calves and neck heaviness',
      onset: 'Insidious, past 4-6 months',
      character: 'Dull muscular sluggishness and mental fogginess',
      radiation: 'Non-radiating',
      associations: 'Mild constipation, heavy menses (menorrhagia), hair thinning',
      timeCourse: 'Persistent throughout the day',
      exacerbatingRelieving: 'Aggravated in air-conditioned environments; slightly better with warm drinks',
      severity: 4,
    },

    hpiDraft: '42-year-old female presents with progressive fatigue, 4 kg weight gain despite normal diet, cold intolerance, and dry skin over the last 4 months. Denies tremors, palpitations, heat intolerance, or visual changes. Menstrual cycles regular but slightly heavier in flow.',

    pastMedicalHistory: [
      'Hashimoto Subclinical Hypothyroidism (recent TFT)',
      'Mild Iron Deficiency Anemia',
      'Obstetric history: P2L2, both full-term normal deliveries',
    ],

    allergies: [
      {
        allergen: 'Sulfa Drugs (Cotrimoxazole)',
        reaction: 'Erythematous maculopapular rash',
        severity: 'Moderate',
      },
    ],

    currentMedications: [
      {
        name: 'Tab. Thyronorm (Levothyroxine)',
        dose: '25 mcg',
        frequency: '1 tab OD (Early morning fasting)',
        indication: 'Hypothyroidism',
      },
      {
        name: 'Tab. Orofer-XT (Iron + Folic Acid)',
        dose: '100 mg elemental Fe',
        frequency: '1 tab OD after lunch',
        indication: 'Iron deficiency',
      },
    ],

    physicalExamNotes: 'HR: 66 bpm regular, BP: 118/76 mmHg, BMI: 27.2 kg/m². Thyroid gland: Mild diffusely enlarged non-tender goiter without discrete nodules or bruit. Skin: Dry, non-pitting mild ankle edema. Deep tendon reflexes: Delayed relaxation phase in Achilles reflex.',

    doctorPrescriptionNotes: '1. Up-titrate Levothyroxine to 50 mcg OD empty stomach with water 45 mins prior to tea/breakfast.\n2. Recheck TSH and Free T4 in 8 weeks.\n3. Continue oral iron supplement for 3 months.\n4. Moderate aerobic exercise 30 mins/day.',

    ayushRxNotes: '1. Kanchanar Guggulu: 2 tabs BD with warm water after meals.\n2. Varunadi Kwatha: 20ml with equal water BD.\n3. Trikatu Churna: 1g with raw honey before meals (Deepana-Pachana).\n4. Pathya: Avoid cold food, excess dairy, and cabbage/cauliflower.',
  },
  {
    id: 'pt-03',
    tokenNumber: 'OPD-07',
    name: 'Mohammad Afzal',
    age: '61',
    gender: 'Male',
    abhaId: '32-7711-2094-1188',
    department: 'Cardiology & Acute Triage',
    intakeLanguage: 'हिन्दी (Hindi)',
    triagePriority: 'Urgent (Red)',
    intakeTimestamp: '10:02 AM IST',
    waitTime: 'Immediate Triage',

    redFlags: [
      {
        title: 'High Triage Score: Exertional Dyspnoea & Chest Tightness',
        description: 'Patient checked in via kiosk with retrosternal pressure radiating to inner left arm upon walking 50 meters.',
        severity: 'critical',
      },
      {
        title: 'Elevated Triage Blood Pressure',
        description: 'Kiosk vitals: BP 168/104 mmHg. Immediate 12-lead ECG and physician triage indicated.',
        severity: 'critical',
      },
    ],

    documents: [
      {
        id: 'doc-301',
        title: 'Prior Coronary Angiogram CD & Discharge Summary',
        date: '15 Mar 2022',
        type: 'Discharge Card',
        hospital: 'Fortis Escorts Heart Institute, Okhla',
        doctor: 'Dr. Ashok Seth',
        summary: 'Underwent PTCA to LAD with Drug Eluting Stent. Advised dual antiplatelet therapy for 12 months.',
        previewLines: [
          'Procedure: Coronary Angiography + Stent to Mid-LAD',
          'LVEF: 45%, Hypokinetic anterior wall',
          'Advised: Ecosprin 75mg, Clopidogrel 75mg, Atorvastatin 40mg',
        ],
        imageSampleType: 'ecg',
      },
    ],

    abnormalLabs: [
      {
        parameter: 'Random Blood Sugar',
        value: '210',
        unit: 'mg/dL',
        normalRange: '< 140 mg/dL',
        flag: 'High',
      },
      {
        parameter: 'Serum Troponin-I (POC Triage)',
        value: '0.08',
        unit: 'ng/mL',
        normalRange: '< 0.04 ng/mL',
        flag: 'High',
      },
    ],

    ayush: {
      prakriti: 'Vata-Kapha (वात-कफ)',
      agni: 'Vishamagni (विषमाग्नि)',
      koshtha: 'Madhyama (मध्यम)',
      dhatuDushya: 'Rasa, Rakta & Mamsa (Hridaya Srotas Avarodha)',
      aharaVihara: 'High saturated fats, smoking history (20 pack-years), high stress',
      gunaLakshana: 'Stambha (Stiffness), Gourava (Heaviness in chest)',
      sampraptiSummary: 'Avarana in Pranavaha and Rasavaha Srotas leading to Hridshoola.',
    },

    chiefComplaint: 'Substernal chest heaviness and shortness of breath (NYHA Class III) on mild exertion for 2 days.',

    socrates: {
      site: 'Central substernal chest, radiating to inner left forearm and lower jaw',
      onset: 'Sudden onset on walking uphill, recurs with increasing frequency',
      character: 'Crushing / heavy pressure as if a tight band around chest',
      radiation: 'Left arm and left side of jaw',
      associations: 'Diaphoresis, nausea, mild dizziness during episodes',
      timeCourse: 'Episodes last 5 to 10 minutes, settle with complete rest',
      exacerbatingRelieving: 'Aggravated by exertion, walking against cold wind; relieved by rest',
      severity: 8,
    },

    hpiDraft: '61-year-old male with known coronary artery disease (post-PCI to LAD in 2022) presents with crescendo angina over the past 48 hours. Reports 3 distinct episodes of retrosternal pressure radiating to the left arm and jaw, accompanied by profuse sweating. Current episode started 20 minutes ago while walking from the hospital parking lot.',

    pastMedicalHistory: [
      'Coronary Artery Disease with PTCA/DES to Mid-LAD (2022)',
      'Essential Hypertension (10 years)',
      'Ex-Smoker (40 pack-years, quit 2 years ago)',
      'Dyslipidemia',
    ],

    allergies: [
      {
        allergen: 'Aspirin (High dose > 300mg)',
        reaction: 'Bronchospasm & severe wheezing',
        severity: 'Moderate',
      },
    ],

    currentMedications: [
      {
        name: 'Tab. Clopidogrel',
        dose: '75 mg',
        frequency: '1 tab OD',
        indication: 'Antiplatelet',
      },
      {
        name: 'Tab. Atorvastatin',
        dose: '40 mg',
        frequency: '1 tab at bedtime',
        indication: 'Lipid lowering',
      },
      {
        name: 'Tab. Metoprolol Succinate XL',
        dose: '50 mg',
        frequency: '1 tab OD morning',
        indication: 'Beta blocker / Angina',
      },
    ],

    physicalExamNotes: 'Anxious, diaphoretic male in moderate discomfort. BP: 168/104 mmHg both arms. Pulse: 94 bpm regular. Heart sounds: S1, S2 present, S4 gallop audible at apex. Lungs: Clear, no rales. JVP: Not elevated. Peripheral pulses: Good volume bilaterally.',

    doctorPrescriptionNotes: 'EMERGENCY ACTION:\n1. Immediate STAT 12-Lead ECG in room 201.\n2. Sublingual Nitroglycerin 0.4mg STAT if SBP > 100 mmHg.\n3. Transfer to Acute Cardiac Care Unit (ICCU) / Cath Lab standby.\n4. Stat Troponin-I and Cardiac Enzymes series.\n5. Continuous telemetry monitoring.',

    ayushRxNotes: 'Allopathic emergency protocol has absolute priority for acute unstable coronary syndrome. Adjunctive/post-stabilization Ayush recommendations: Arjuna Ksheerapaka and Prabhakar Vati only after clearance from attending cardiologist.',
  },
];
