// ✏️ Edit this file: all links and personal details live here. Empty strings render as "link coming soon".
export const links = { email: 'kailasasatya6@gmail.com', github: 'https://github.com/satyak6', linkedin: 'https://www.linkedin.com/in/satya-kailasa-9a9696375/', resume: '/resume.pdf', photo: '/photo.jpg' };
export const projects = [
 { id:'controlplane', n:'01', name:'ControlPlane.ai', title:'Responsible AI Governance Platform', featured:true, status:null,
   desc:'A platform for evaluating AI inputs and responses across five dimensions: privacy, security, bias, grounding, and policy compliance.',
   stack:['React','Vite','Tailwind CSS','FastAPI','Python','LangGraph','SQLite','SQLAlchemy','Firebase Auth'],
   image:'/projects/controlplane.webp', github:'https://github.com/satyak6/controlplane-ai', demo:'https://controlplane-ai-am59.vercel.app/', caseStudy:'#deep-controlplane' },
 { id:'jobprep', n:'02', name:'JobPrep AI', title:'AI-Powered Job Preparation Platform', status:null,
   desc:'A full-stack platform for personalized interview preparation and skill assessment.',
   stack:['React','Node.js','Express','MongoDB','JWT','Gemini API'], image:'/projects/jobprep.webp', github:'https://github.com/satyak6/ai-interview-prep', demo:'https://prepwise-7vypike2o-satya22.vercel.app/login', caseStudy:'#deep-jobprep' },
 { id:'agency', n:'03', name:'Agency Manager', title:'Agency Management System', status:'In Development',
   desc:'A freelance project: a centralised workspace for client records, leads, payment tracking, project deliverables, deadlines, and editor assignments.',
   stack:['React','Vite','Tailwind CSS','Firebase Auth','Cloud Firestore'], image:'/projects/agency.webp', github:'https://github.com/satyak6/agency-management-system', demo:'https://agency-management-system-psi.vercel.app/', caseStudy:'#deep-agency' },
];
export const deepDives = [
 { id:'controlplane', name:'ControlPlane.ai', arch:['React Frontend','FastAPI REST Backend','LangGraph Workflow','Input Analysis → Security Scan → Bias → Grounding','Policy-based Decision Routing','SQLite Persistence (SQLAlchemy)'],
   steps:{ Problem:'AI inputs and outputs need checking for privacy leaks, security risks, bias, ungrounded claims, and policy violations before they can be trusted.',
   Architecture:'A React client talks to a FastAPI REST backend. A LangGraph workflow chains input analysis, security scanning, bias detection, and grounding checks, then routes each interaction to a policy-based decision. Results are stored per account.',
   Implementation:'Python detection modules cover PII exposure, prompt injection, bias, and hallucinations, each run as a separate step in the LangGraph workflow. Firebase Google sign-in guards protected endpoints, and SQLAlchemy over SQLite stores user-specific data.',
   'Technical challenges':'Keeping detection pipelines independent so new checks can be added without touching the workflow, and verifying Firebase tokens on every protected route.',
   Outcome:'A working end-to-end evaluation flow with authentication and persistent history.' } },
 { id:'jobprep', name:'AI Job Preparation Platform',
   steps:{ Problem:'Generic interview prep ignores what a candidate already knows and what they lack.',
   Architecture:'React frontend, Express REST API on Node.js, MongoDB for persistence, Google Gemini API for analysis.',
   Implementation:'Uploaded resumes are analysed with Gemini to extract skills and identify strengths and gaps. Prompt-engineered workflows then generate tailored interview questions and preparation recommendations. Users sign up with bcrypt-hashed passwords and receive JWTs that protect private routes.',
   'Technical challenges':'Turning free-form model output into structured recommendations the UI can render, and separating public from protected API routes cleanly.',
   Outcome:'Users get personalised preparation guidance saved to their account.' } },
 { id:'agency', name:'Agency Management System', status:'In Development',
   steps:{ Problem:'Agencies track clients, payments, deliverables, and editor assignments across scattered sheets and chats.',
   Architecture:'React + Vite client using Firebase Authentication and Cloud Firestore directly, with no custom backend.',
   Implementation:'Google sign-in, records for clients and leads, payment and editor-payment tracking, and dashboards for revenue, expenses, and content production.',
   'Technical challenges':'Modelling Firestore collections so dashboard aggregates stay cheap to read.',
   Outcome:'Core workflows are being built; this project is still in development.' } },
];
export const skills = { Languages:['C++','C','Python','JavaScript'], Frontend:['React.js','HTML','CSS','Vite','Tailwind CSS'],
 Backend:['Node.js','Express.js','FastAPI','REST APIs'], Databases:['MongoDB','SQLite','SQLAlchemy','Cloud Firestore'],
 Authentication:['Firebase Authentication','JWT','bcrypt'], 'Frameworks & tools':['LangGraph','Gemini API','Prompt Engineering','Git','GitHub','VS Code'] };