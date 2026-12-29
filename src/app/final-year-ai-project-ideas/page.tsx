import GuidePage from "@/components/GuidePage";
import { buildMetadata } from '@/lib/seo';

const PATH = '/final-year-ai-project-ideas';
const TITLE = '20+ Final Year AI & ML Project Ideas (2027) | Prompt Techies';
const DESC = 'Final year AI and machine learning project ideas for B.Tech, CSE and IT students, with datasets, tech stacks and difficulty levels. Generative AI, computer vision, NLP and more.';

export const metadata = buildMetadata({
  title: TITLE, description: DESC, path: PATH,
  keywords: ['final year project ideas', 'AI project ideas', 'machine learning project ideas', 'final year projects for CSE', 'B.Tech AI projects', 'generative AI projects', 'major project ideas'],
});

export default function Page() {
  return (
    <GuidePage
      path={PATH} title={TITLE} description={DESC}
      eyebrow="Updated for 2027 · For B.Tech, CSE, IT & AIML students"
      h1="Final Year AI Project" h1Accent="Ideas"
      question="What is a good AI project for final year?"
      answer="A good final year AI project solves one specific problem, uses data you can actually get, and runs as a working demo. Strong choices include a RAG chatbot for your college, crop disease detection, a resume screening system and a student placement predictor. Pick one that fits your team’s skills and a 4–6 month timeline."
      intro="A strong final year project gets you through viva and into interviews. These AI and machine learning project ideas are scoped for a 4–6 month major project, with a suggested stack and where to find data, so you can pick one and start this week."
      sections={[
        { id: 'genai', title: 'Generative AI Projects', items: [
          { name: 'RAG Chatbot for Your College', desc: 'Answers questions from the syllabus, circulars and handbooks using retrieval-augmented generation.', meta: 'Stack: LLM API, vector DB, LangChain or LlamaIndex · Data: college PDFs', tag: 'Intermediate' },
          { name: 'AI Interview Coach', desc: 'Runs mock technical interviews by voice and scores answers on accuracy and clarity.', meta: 'Stack: speech-to-text, LLM API, React', tag: 'Advanced' },
          { name: 'Multilingual Document Summariser', desc: 'Summarises English documents into Telugu, Hindi or Tamil with key points.', meta: 'Stack: LLM API, translation, Streamlit', tag: 'Beginner' },
          { name: 'Code Explanation Assistant', desc: 'Explains any GitHub repository file by file for new contributors.', meta: 'Stack: GitHub API, LLM API, Next.js', tag: 'Intermediate' },
          { name: 'AI Agent for Research Papers', desc: 'Searches arXiv, reads papers and writes a cited literature survey.', meta: 'Stack: agent framework, arXiv API, Python', tag: 'Advanced' },
          { name: 'Text-to-SQL Data Assistant', desc: 'Ask questions in plain English and get answers from a database.', meta: 'Stack: LLM API, PostgreSQL, FastAPI', tag: 'Intermediate' },
        ]},
        { id: 'cv', title: 'Computer Vision Projects', items: [
          { name: 'Crop Disease Detection', desc: 'Classifies leaf images into diseases and suggests treatment.', meta: 'Data: PlantVillage dataset · Stack: CNN, TensorFlow Lite', tag: 'Intermediate' },
          { name: 'Indian Sign Language Recognition', desc: 'Translates hand gestures to text and speech in real time.', meta: 'Stack: MediaPipe, LSTM, OpenCV', tag: 'Advanced' },
          { name: 'Helmet & Number Plate Detection', desc: 'Detects riders without helmets and reads their number plates.', meta: 'Stack: YOLO, OCR, Python', tag: 'Advanced' },
          { name: 'Face Recognition Attendance', desc: 'Marks classroom attendance from a camera feed with anti-spoofing.', meta: 'Stack: OpenCV, face embeddings, Flask', tag: 'Intermediate' },
          { name: 'Driver Drowsiness Detection', desc: 'Alerts drivers when eye and yawn patterns show fatigue.', meta: 'Stack: OpenCV, dlib, Raspberry Pi', tag: 'Beginner' },
          { name: 'Medical X-ray Classifier', desc: 'Detects pneumonia from chest X-rays with explainable heatmaps.', meta: 'Data: public chest X-ray datasets · Stack: PyTorch, Grad-CAM', tag: 'Advanced' },
        ]},
        { id: 'nlp', title: 'NLP Projects', items: [
          { name: 'Fake News Detector', desc: 'Classifies news articles and WhatsApp forwards as reliable or misleading.', meta: 'Stack: transformers, Python, Flask', tag: 'Intermediate' },
          { name: 'Resume Screening System', desc: 'Ranks resumes against a job description and explains the score.', meta: 'Stack: embeddings, scikit-learn, React', tag: 'Beginner' },
          { name: 'Customer Review Sentiment Dashboard', desc: 'Analyses product reviews by aspect: price, quality, delivery.', meta: 'Stack: aspect-based sentiment, Streamlit', tag: 'Beginner' },
          { name: 'Spam & Scam SMS Classifier', desc: 'Flags UPI scam and phishing SMS in an Android app.', meta: 'Stack: NLP classifier, TensorFlow Lite, Android', tag: 'Intermediate' },
          { name: 'Automatic Question Paper Generator', desc: 'Generates balanced question papers from a syllabus by Bloom\'s level.', meta: 'Stack: LLM API, Python', tag: 'Intermediate' },
        ]},
        { id: 'ml', title: 'Machine Learning & Data Projects', items: [
          { name: 'Student Placement Predictor', desc: 'Predicts placement chances and recommends skills to improve.', meta: 'Stack: scikit-learn, XGBoost, dashboard', tag: 'Beginner' },
          { name: 'Credit Card Fraud Detection', desc: 'Detects fraudulent transactions on imbalanced data.', meta: 'Data: public Kaggle dataset · Stack: XGBoost, SMOTE', tag: 'Intermediate' },
          { name: 'Crop Yield Prediction', desc: 'Predicts yield from soil, rainfall and temperature data.', meta: 'Stack: regression models, FastAPI', tag: 'Beginner' },
          { name: 'Stock Trend Forecasting', desc: 'Forecasts trends with time-series models and news sentiment.', meta: 'Stack: LSTM, Prophet, Python', tag: 'Advanced' },
          { name: 'Personalised Course Recommender', desc: 'Recommends courses based on learning history and goals.', meta: 'Stack: collaborative filtering, Next.js', tag: 'Intermediate' },
          { name: 'Energy Consumption Forecaster', desc: 'Forecasts building energy use and suggests savings.', meta: 'Stack: time-series ML, IoT data', tag: 'Intermediate' },
        ]},
        { id: 'choose', title: 'How to Choose Your Final Year Project', steps: [
          'Pick a problem you can explain in one sentence to your external examiner.',
          'Check that data exists before you commit: public datasets, APIs or data you can collect.',
          'Match the difficulty to your team: one ambitious module plus solid basics beats an unfinished giant.',
          'Build a working demo early, then improve accuracy. Examiners grade what runs.',
          'Document as you go: problem statement, architecture diagram, results table and limitations.',
          'Put it on GitHub with a clear README. It becomes your strongest resume line.',
        ]},
      ]}
      faqs={[
        { q: 'Which AI project is best for final year?', a: 'The best final year AI project solves a real, specific problem and has accessible data. Generative AI projects such as a RAG chatbot or interview coach are in demand with recruiters in 2027, while computer vision projects like crop disease detection are reliable and well documented.' },
        { q: 'Are AI projects good for CSE final year?', a: 'Yes. AI and machine learning projects show skills recruiters look for and fit CSE, IT and AIML syllabi. Choose one with a working demo and measurable results.' },
        { q: 'Where can I get datasets for my project?', a: 'Kaggle, the UCI Machine Learning Repository, Hugging Face Datasets and government open data portals such as data.gov.in are good starting points.' },
        { q: 'Can I use ChatGPT or Claude APIs in a final year project?', a: 'Yes, most colleges accept LLM APIs as long as your own contribution is clear: the retrieval pipeline, evaluation, interface or fine-tuning you built around the model.' },
        { q: 'Does Prompt Techies help with AI projects?', a: 'Prompt Techies runs hands-on AI bootcamps and project-based programs for colleges, where students build real AI projects with mentor guidance.' },
      ]}
      cta={{ title: 'Build your AI project with mentors', text: 'Prompt Techies runs project-based AI bootcamps for colleges. Students go from idea to working demo with expert guidance.' }}
      related={[
        { href: '/hackathon-ideas', label: '50+ hackathon ideas' },
        { href: '/ai-tools-for-students', label: 'Best AI tools for students' },
        { href: '/how-to-organize-a-hackathon', label: 'How to organise a hackathon' },
        { href: '/prompt-engineering-for-beginners', label: 'Prompt engineering for beginners' },
      ]}
    />
  );
}
