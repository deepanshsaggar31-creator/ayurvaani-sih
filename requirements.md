# MediKiosk: Patient Case-Taking Software - Requirements Document

## 1. Project Overview
**MediKiosk** is an AI-powered clinical history software platform that allows patients to record a comprehensive medical history through natural voice conversation and guided touchscreen interaction. It also scans and digitizes existing physical medical documents, generating a structured, physician-ready clinical history summary that integrates with the hospital information system (HIS) and the ABDM ecosystem.

## 2. Target Audience
- **Patients**: Including elderly, rural, low-literacy, and first-visit patients.
- **Physicians/Doctors**: Both Allopathic and AYUSH practitioners.
- **Triage Staff**: For emergency symptom prioritization.

## 3. Core Modules & Backend Requirements

### Module A: Conversational Multimodal History Engine
- **Voice & Touch Input**: Process natural language speech (Hindi, English, regional languages) and touch interactions simultaneously.
- **Adaptive Questioning**: Dynamic branching based on chief complaint (e.g., SOCRATES framework).
- **AYUSH History Mode**: Support for Ayurvedic specific parameters (Prakriti, Vikriti, Agni, Koshtha, Dashavidha Pariksha, etc.).
- **Red-flag Detection**: AI flags emergency symptoms (e.g., acute chest pain) and triggers priority alerts.
- **Backend Tech Needs**: Speech-to-Text (ASR) integration (e.g., Bhashini / AI4Bharat), NLP/LLM for conversational logic and intent extraction, Text-to-Speech (TTS) for audio prompts.

### Module B: Medical Document Digitization & Intelligence
- **Document Processing**: OCR pipeline to handle handwritten and printed prescriptions, lab reports, and discharge summaries in multiple languages.
- **Intelligent Extraction**: Extract diagnoses, medications (with dosages), investigation results (with reference ranges).
- **Chronological Organization**: Date parsing and sorting of medical events.
- **Abnormal-value Highlighting**: Rule-based or AI-based flagging of out-of-range lab values.
- **Backend Tech Needs**: Vision/OCR Models, Document AI, data structuring algorithms.

### Module C: Structured History Summary Generator
- **AI Summarization**: Synthesize conversational history and digitized documents into a single standard clinical format (Chief complaint -> HPI -> Past medical/surgical -> Drug & allergy -> Family -> Personal -> ROS -> Prior investigations).
- **Physician Interface**: API endpoints to provide the summary to the frontend, allowing doctors to accept, amend, or reject.
- **Bilingual Output**: Generation of summaries in English/Hindi for patient confirmation.
- **Backend Tech Needs**: LLM for text summarization and formatting.

### Module D: Consent, Privacy & ABDM Integration
- **ABDM/ABHA Integration**: Patient authentication via ABHA ID, generation of ABHA linked records, FHIR-based interoperability.
- **Consent Management**: Digital Personal Data Protection Act 2023 compliance, explicit granular consent capture.
- **Data Security**: Secure, ephemeral processing of voice and document AI; session termination (clear temporary data post-submission).
- **Backend Tech Needs**: ABDM API integration, secure data storage, ephemeral in-memory processing or automatic data purging.

## 4. End-to-End Patient Journey Architecture
1. **Identify**: Patient logs in (ABHA ID/Aadhaar) -> Grants consent.
2. **Converse**: Multimodal interview (Chief complaint, HPI, etc.).
3. **Scan**: Upload/capture documents -> AI structures them.
4. **Summarize & Route**: AI generates summary -> Pushed to HIS/EMR.
5. **Consult**: Physician reviews the structured summary.

## 5. Non-Functional Requirements
- **Performance**: Near real-time response for conversational AI; fast processing for document OCR.
- **Scalability**: Ability to handle high-throughput outpatient department (OPD) traffic (up to thousands of patients daily).
- **Security & Privacy**: Strict adherence to healthcare data compliance, no persistent storage of unconsented raw data.
- **Accessibility**: Audio-guided mode, multilingual support, high-contrast modes.

## 6. Proposed Backend Technology Stack
- **BaaS / Backend**: Supabase (Platform for Database, Auth, Edge Functions, and Storage).
- **Database**: Supabase PostgreSQL (Relational data, FHIR compliance, Row Level Security).
- **Compute**: Supabase Edge Functions (Deno/TypeScript) for AI, OCR, and external APIs.
- **Authentication**: Supabase Auth (Email/Phone) + Custom ABHA ID integration.
- **Storage**: Supabase Storage for secure, ephemeral storage of audio and document scans.
- **AI/ML Services**: Gemini APIs (or OpenAI), Bhashini (for Indic languages), custom OCR models.
- **Integration**: ABDM Sandbox APIs, Hospital Information System (HIS) webhooks/APIs.
