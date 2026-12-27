import Link from "next/link";
import Footer from "@/components/Footer";
import { buildMetadata } from '@/lib/seo';
import GuideHeader, { GUIDE_PUBLISHED, GUIDE_UPDATED } from '@/components/GuideHeader';
import { generateWebPageSchema, generateBreadcrumbSchema, generateGuideSchema } from '@/data/seoData';

const TITLE = '50+ Hackathon Ideas for Students (2027) | Prompt Techies';
const DESC = '50+ winning hackathon project ideas for beginners and pros: AI, generative AI, web, healthcare, fintech, IoT, sustainability and education, with tech stacks and tips to win.';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESC,
  path: '/hackathon-ideas',
  keywords: ['hackathon ideas', 'hackathon project ideas', 'best hackathon ideas', 'AI hackathon ideas', 'hackathon ideas for beginners', 'hackathon ideas for students', 'generative AI project ideas', 'tech project ideas'],
});

type Idea = { name: string; desc: string; stack: string; level: 'Beginner' | 'Intermediate' | 'Advanced' };

const TRACKS: { id: string; title: string; ideas: Idea[] }[] = [
  {
    id: 'generative-ai', title: 'Generative AI & LLM Hackathon Ideas', ideas: [
      { name: 'Lecture-to-Notes Assistant', desc: 'Upload a class recording; get notes, flashcards and a quiz generated automatically.', stack: 'Whisper, LLM API, Next.js', level: 'Beginner' },
      { name: 'Regional Language Govt-Scheme Bot', desc: 'WhatsApp bot that explains government schemes in Telugu, Hindi or Tamil and checks eligibility.', stack: 'LLM API, RAG, WhatsApp Cloud API', level: 'Intermediate' },
      { name: 'Resume vs Job-Description Matcher', desc: 'Scores a resume against a job post and rewrites bullet points to close the gaps.', stack: 'LLM API, Python, Streamlit', level: 'Beginner' },
      { name: 'AI Code Reviewer for Student Projects', desc: 'Reviews GitHub pull requests and explains bugs in simple language for learners.', stack: 'GitHub API, LLM API, Node.js', level: 'Intermediate' },
      { name: 'Legal Document Simplifier', desc: 'Turns rental agreements and terms of service into plain-language summaries with red flags.', stack: 'RAG, vector DB, React', level: 'Intermediate' },
      { name: 'Multi-Agent Research Assistant', desc: 'Agents that search, read papers and write a cited literature review on any topic.', stack: 'Agent SDK, search API, Python', level: 'Advanced' },
      { name: 'Voice Assistant for Farmers', desc: 'Voice-first app giving crop, weather and mandi-price advice in local languages.', stack: 'Speech-to-text, LLM API, Flutter', level: 'Advanced' },
      { name: 'Interview Practice Coach', desc: 'Mock interviews with an AI interviewer that gives feedback on answers and confidence.', stack: 'Realtime voice API, React', level: 'Intermediate' },
    ],
  },
  {
    id: 'healthcare', title: 'Healthcare Hackathon Ideas', ideas: [
      { name: 'Prescription Reader', desc: 'Scan a handwritten prescription; get medicine names, dosage reminders and generic alternatives.', stack: 'OCR, LLM API, React Native', level: 'Intermediate' },
      { name: 'Blood Donor Finder', desc: 'Real-time map that matches urgent blood requests with nearby verified donors.', stack: 'Firebase, Maps API, Flutter', level: 'Beginner' },
      { name: 'Mental Health Check-in App', desc: 'Daily mood journaling with trend detection and links to helplines when risk rises.', stack: 'NLP sentiment, Next.js, Supabase', level: 'Beginner' },
      { name: 'Hospital Bed Availability Tracker', desc: 'Live dashboard of beds, oxygen and ICU availability across city hospitals.', stack: 'Node.js, PostgreSQL, WebSockets', level: 'Intermediate' },
      { name: 'Skin Condition Triage', desc: 'Photo-based screening that suggests whether to see a dermatologist urgently.', stack: 'Computer vision, TensorFlow Lite', level: 'Advanced' },
      { name: 'Elderly Fall Detection', desc: 'Phone or wearable sensor data detects falls and alerts family automatically.', stack: 'Accelerometer data, ML, Android', level: 'Advanced' },
      { name: 'Medicine Expiry & Stock Manager', desc: 'Inventory tool for small pharmacies with expiry alerts and reorder suggestions.', stack: 'React, Firebase', level: 'Beginner' },
    ],
  },
  {
    id: 'education', title: 'Education & EdTech Hackathon Ideas', ideas: [
      { name: 'Personalised Doubt Solver', desc: 'Students photo a problem; the AI explains it step by step at their level.', stack: 'Vision LLM, Next.js', level: 'Intermediate' },
      { name: 'Attendance via Face Recognition', desc: 'Classroom camera marks attendance and flags proxy attempts.', stack: 'OpenCV, Python, Flask', level: 'Intermediate' },
      { name: 'Peer Project Matchmaker', desc: 'Matches students into hackathon or project teams by skills and interests.', stack: 'React, Supabase', level: 'Beginner' },
      { name: 'Sign Language Translator', desc: 'Real-time translation of Indian Sign Language gestures into text and speech.', stack: 'MediaPipe, TensorFlow', level: 'Advanced' },
      { name: 'Placement Readiness Tracker', desc: 'Tracks DSA practice, projects and mock-test scores to predict placement readiness.', stack: 'Next.js, PostgreSQL, charts', level: 'Beginner' },
      { name: 'Offline Learning App for Rural Schools', desc: 'Lessons and quizzes that sync when internet is available.', stack: 'PWA, IndexedDB', level: 'Intermediate' },
      { name: 'AI Viva Examiner', desc: 'Asks oral questions about a student\'s project and grades their understanding.', stack: 'Voice API, LLM API', level: 'Advanced' },
    ],
  },
  {
    id: 'fintech', title: 'FinTech Hackathon Ideas', ideas: [
      { name: 'Student Expense Splitter', desc: 'Split hostel, trip and mess bills with UPI payment links and reminders.', stack: 'React Native, Firebase', level: 'Beginner' },
      { name: 'UPI Fraud Message Detector', desc: 'Classifies SMS and WhatsApp messages as scam or safe before you pay.', stack: 'NLP classifier, Android', level: 'Intermediate' },
      { name: 'Financial Literacy Game', desc: 'Gamified simulator teaching budgeting, savings and credit scores.', stack: 'Unity or Phaser, web', level: 'Beginner' },
      { name: 'Small Shop Credit Ledger', desc: 'Digital khata for shopkeepers with automatic payment reminders.', stack: 'Flutter, Supabase', level: 'Beginner' },
      { name: 'Receipt-to-Budget Tracker', desc: 'Scan bills; auto-categorise spending and show monthly insights.', stack: 'OCR, LLM API, Next.js', level: 'Intermediate' },
      { name: 'Micro-loan Risk Scorer', desc: 'Alternative credit scoring for first-time borrowers using non-traditional data.', stack: 'Python, scikit-learn, FastAPI', level: 'Advanced' },
    ],
  },
  {
    id: 'sustainability', title: 'Sustainability & Smart City Hackathon Ideas', ideas: [
      { name: 'Waste Segregation Scanner', desc: 'Point the camera at waste; the app says which bin it goes in.', stack: 'Image classification, Flutter', level: 'Intermediate' },
      { name: 'Pothole Reporter', desc: 'Citizens report potholes with GPS photos; a dashboard shows hotspots for authorities.', stack: 'Maps API, Firebase, React', level: 'Beginner' },
      { name: 'Campus Carbon Tracker', desc: 'Tracks electricity, travel and food emissions for a college campus.', stack: 'Next.js, charts, IoT meters', level: 'Intermediate' },
      { name: 'Smart Parking Finder', desc: 'Shows free parking spots using sensors or camera feeds.', stack: 'IoT, computer vision, Maps', level: 'Advanced' },
      { name: 'Flood Early Warning', desc: 'Combines rainfall and water-level data to alert residents before flooding.', stack: 'Weather API, ML, SMS gateway', level: 'Advanced' },
      { name: 'Food Donation Connector', desc: 'Connects restaurants and hostels with leftover food to NGOs nearby.', stack: 'React, Supabase, Maps', level: 'Beginner' },
      { name: 'Air Quality Route Planner', desc: 'Suggests walking and cycling routes with the cleanest air.', stack: 'AQI API, Maps, Next.js', level: 'Intermediate' },
    ],
  },
  {
    id: 'iot', title: 'IoT & Hardware Hackathon Ideas', ideas: [
      { name: 'Smart Irrigation System', desc: 'Soil-moisture sensors water crops automatically and send updates to the farmer\'s phone.', stack: 'ESP32, sensors, Blynk', level: 'Beginner' },
      { name: 'Women Safety Wearable', desc: 'Panic button sends live location and audio to emergency contacts.', stack: 'ESP32, GPS, GSM module', level: 'Intermediate' },
      { name: 'Smart Energy Meter', desc: 'Shows real-time appliance power use and predicts the monthly bill.', stack: 'Current sensor, ESP32, dashboard', level: 'Intermediate' },
      { name: 'Gas Leak Detector', desc: 'Detects LPG leaks, cuts supply and alerts the owner.', stack: 'MQ sensor, Arduino, relay', level: 'Beginner' },
      { name: 'Cold-Chain Monitor', desc: 'Tracks vaccine or food temperature during transport and flags breaches.', stack: 'Temperature sensors, LoRa, cloud', level: 'Advanced' },
      { name: 'Smart Dustbin', desc: 'Bins report fill level so collection routes can be optimised.', stack: 'Ultrasonic sensor, ESP32, Maps', level: 'Beginner' },
    ],
  },
  {
    id: 'web-dev', title: 'Web & App Development Hackathon Ideas', ideas: [
      { name: 'College Event Hub', desc: 'One app for all campus events, registrations, certificates and QR check-in.', stack: 'Next.js, Supabase', level: 'Beginner' },
      { name: 'Lost & Found for Campus', desc: 'Post and match lost items with image search and chat.', stack: 'React, Firebase', level: 'Beginner' },
      { name: 'Real-time Collaborative Whiteboard', desc: 'Multi-user whiteboard for group study with voice chat.', stack: 'WebSockets, Canvas, WebRTC', level: 'Advanced' },
      { name: 'Local Artisan Marketplace', desc: 'Lets local artisans sell online with zero-commission storefronts.', stack: 'Next.js, Stripe or Razorpay', level: 'Intermediate' },
      { name: 'Accessibility Checker Extension', desc: 'Browser extension that finds and explains accessibility issues on any website.', stack: 'Chrome extension, axe-core', level: 'Intermediate' },
      { name: 'Volunteer Management Platform', desc: 'NGOs post tasks; volunteers sign up and log verified hours.', stack: 'React, Node.js, PostgreSQL', level: 'Beginner' },
    ],
  },
  {
    id: 'cybersecurity', title: 'Cybersecurity & Blockchain Hackathon Ideas', ideas: [
      { name: 'Phishing Link Checker', desc: 'Paste or share any link to get a safety score before opening it.', stack: 'URL analysis, ML, browser extension', level: 'Intermediate' },
      { name: 'Certificate Verification on Blockchain', desc: 'Colleges issue tamper-proof certificates that employers verify instantly.', stack: 'Solidity, Polygon, React', level: 'Advanced' },
      { name: 'Password Breach Alert', desc: 'Checks whether your emails appear in known breaches and guides you to fix them.', stack: 'Breach API, Next.js', level: 'Beginner' },
      { name: 'Deepfake Detector', desc: 'Flags manipulated images and videos shared on social media.', stack: 'Computer vision, PyTorch', level: 'Advanced' },
      { name: 'Secure E-Voting for Student Elections', desc: 'Anonymous, verifiable voting for college elections.', stack: 'Cryptography, Node.js', level: 'Advanced' },
      { name: 'Privacy Policy Analyzer', desc: 'Summarises what data an app collects and rates its privacy risk.', stack: 'LLM API, React', level: 'Beginner' },
    ],
  },
  {
    id: 'agritech', title: 'AgriTech & Social Impact Hackathon Ideas', ideas: [
      { name: 'Crop Disease Detector', desc: 'Photograph a leaf to identify disease and get treatment advice in local language.', stack: 'CNN, TensorFlow Lite, Flutter', level: 'Intermediate' },
      { name: 'Farmer-to-Buyer Marketplace', desc: 'Lets farmers sell directly to buyers and see fair market prices.', stack: 'React Native, Firebase', level: 'Beginner' },
      { name: 'Disaster Relief Coordinator', desc: 'Maps needs and resources during floods or cyclones for volunteers.', stack: 'Maps API, Supabase, SMS', level: 'Intermediate' },
      { name: 'Job Board for Persons with Disabilities', desc: 'Accessible job portal with inclusive employer listings.', stack: 'Next.js, accessibility-first UI', level: 'Beginner' },
      { name: 'Yield Prediction Model', desc: 'Predicts crop yield from soil, weather and historical data.', stack: 'Python, ML, FastAPI', level: 'Advanced' },
    ],
  },
];

const TOTAL = TRACKS.reduce((n, t) => n + t.ideas.length, 0);

const FAQS = [
  { q: 'What is a good hackathon idea for beginners?', a: 'Pick a small, real problem you have faced, such as a campus lost-and-found app, a bill splitter or a blood donor finder. Beginner ideas should be buildable in 24–36 hours with tools you already know, like React and Firebase.' },
  { q: 'How do I choose a winning hackathon idea?', a: 'Judges reward a clear problem, a working demo and real impact. Choose an idea that matches the hackathon theme, solves a specific problem for a specific user, and can show a complete flow in a 3-minute demo.' },
  { q: 'What are the best AI hackathon ideas in 2027?', a: 'Strong AI ideas combine an LLM with a real data source: regional-language assistants, AI code reviewers, document simplifiers, interview coaches and multi-agent research tools. Use RAG or tool calling so the demo does more than a plain chatbot.' },
  { q: 'Can I use the same idea in multiple hackathons?', a: 'Yes, as long as the rules allow pre-existing work. Most hackathons require code to be written during the event, so rebuild it fresh and add new features each time.' },
  { q: 'How can my college host a hackathon?', a: 'Prompt Techies runs AI hackathons and bootcamps for colleges across India, handling problem statements, mentors, judging and the event day. Contact us to plan one for your campus.' },
];

export default function HackathonIdeasPage() {
  const webpageSchema = generateWebPageSchema(TITLE, DESC, '/hackathon-ideas');
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', item: '' },
    { name: 'Hackathons', item: '/hackathons' },
    { name: 'Hackathon Ideas', item: '/hackathon-ideas' },
  ]);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best Hackathon Ideas',
    numberOfItems: TOTAL,
    itemListElement: TRACKS.flatMap(t => t.ideas).map((i, idx) => ({ '@type': 'ListItem', position: idx + 1, name: i.name })),
  };

  return (
    <main id="main" className="flex min-h-screen flex-col w-full bg-[#0a0a0a] text-white">
      {[webpageSchema, generateGuideSchema(`${TOTAL} Best Hackathon Ideas for Students`, DESC, '/hackathon-ideas', GUIDE_PUBLISHED, GUIDE_UPDATED), breadcrumbSchema, faqSchema, listSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <GuideHeader
        crumb="Hackathon Ideas"
        eyebrow={`${TOTAL} ideas · ${TRACKS.length} tracks`}
        h1={<>{TOTAL} Best <span className="text-[#004bff]">Hackathon Ideas</span> for Students</>}
        question="What are good hackathon ideas for students?"
        answer="Good hackathon ideas solve one clear problem and can be demoed within 24 to 36 hours. For beginners, try a blood donor finder, a campus lost-and-found app or a student expense splitter. For AI hackathons, try a regional-language government scheme bot, a prescription reader or an AI interview coach."
        intro="Browse ideas across AI, healthcare, education, fintech, sustainability, IoT, web, cybersecurity and agritech. Each one lists a difficulty level and a suggested tech stack so your team can start building in the first hour."
        toc={TRACKS.map(t => ({ id: t.id, label: t.title.replace(' Hackathon Ideas', '') }))}
      />

      {TRACKS.map(track => (
        <section key={track.id} id={track.id} className="px-6 py-12 max-w-5xl mx-auto w-full scroll-mt-24">
          <h2 className="text-2xl lg:text-3xl font-bold mb-6">{track.title}</h2>
          <ol className="grid md:grid-cols-2 gap-4">
            {track.ideas.map(idea => (
              <li key={idea.name} className="p-6 bg-[#121212] border border-white/5 rounded-3xl">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-lg font-bold">{idea.name}</h3>
                  <span className="shrink-0 text-xs px-2 py-1 rounded-full bg-[#004bff]/10 text-[#6f9bff]">{idea.level}</span>
                </div>
                <p className="text-gray-400 text-sm mb-3">{idea.desc}</p>
                <p className="text-xs text-gray-500"><span className="text-gray-300">Stack:</span> {idea.stack}</p>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <section className="px-6 py-12 max-w-5xl mx-auto w-full">
        <h2 className="text-2xl lg:text-3xl font-bold mb-6">How to Win a Hackathon: 6 Tips</h2>
        <ol className="space-y-3 text-gray-300 list-decimal pl-6">
          <li><strong>Match the theme.</strong> Judges score relevance first; tie your idea directly to the problem statement.</li>
          <li><strong>Name one user and one problem.</strong> “Farmers in Telangana can’t read English advisories” beats “AI for agriculture”.</li>
          <li><strong>Demo beats slides.</strong> A working end-to-end flow wins over a long feature list.</li>
          <li><strong>Use APIs, don’t rebuild.</strong> Use LLM, maps and payment APIs so you spend time on your unique part.</li>
          <li><strong>Split roles early.</strong> Frontend, backend, AI or data, and one person owning the pitch.</li>
          <li><strong>Rehearse a 3-minute pitch.</strong> Problem, demo, impact, what’s next.</li>
        </ol>
      </section>

      <section className="px-6 py-12 max-w-5xl mx-auto w-full">
        <h2 className="text-2xl lg:text-3xl font-bold mb-6">Hackathon Ideas FAQ</h2>
        <div className="space-y-4">
          {FAQS.map(f => (
            <details key={f.q} className="p-6 bg-[#121212] border border-white/5 rounded-3xl">
              <summary className="font-semibold cursor-pointer">{f.q}</summary>
              <p className="text-gray-400 mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 max-w-5xl mx-auto w-full">
        <div className="p-10 rounded-[40px] bg-[#004bff] text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">Want to run a hackathon at your college?</h2>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">Prompt Techies plans and runs AI hackathons and bootcamps for colleges: problem statements, mentors, judging and the event day.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact" className="px-6 py-3 rounded-full bg-white text-[#004bff] font-semibold">Plan a hackathon</Link>
            <Link href="/hackathons" className="px-6 py-3 rounded-full border border-white/60 font-semibold">Our hackathons</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
