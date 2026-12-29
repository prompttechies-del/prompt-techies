import GuidePage from "@/components/GuidePage";
import { buildMetadata } from '@/lib/seo';

const PATH = '/ai-tools-for-students';
const TITLE = '20 Best AI Tools for Students in 2027 | Prompt Techies';
const DESC = 'The best AI tools for students: study and research assistants, coding tools, writing helpers, presentation makers and productivity apps, plus how to use AI without breaking college rules.';

export const metadata = buildMetadata({
  title: TITLE, description: DESC, path: PATH,
  keywords: ['AI tools for students', 'best AI tools for students', 'AI tools for college students', 'free AI tools for students', 'AI tools for coding', 'AI study tools'],
});

export default function Page() {
  return (
    <GuidePage
      path={PATH} title={TITLE} description={DESC}
      eyebrow="Updated for 2027 · Many have free tiers"
      h1="Best AI Tools for" h1Accent="Students"
      question="What are the best AI tools for students?"
      answer="The best AI tools for students depend on the task. Claude, ChatGPT and Gemini explain concepts and help you practise. NotebookLM answers questions from your own notes, and Perplexity finds cited sources. GitHub Copilot, Claude Code and Cursor help with coding, while Canva and Gamma speed up presentations."
      intro="AI tools can help you learn faster, code better and finish projects on time, if you use them well. Here are the most useful AI tools for college students, grouped by what you need them for."
      sections={[
        { id: 'assistants', title: 'AI Assistants for Study & Research', items: [
          { name: 'Claude', desc: 'Strong at explaining concepts step by step, reviewing long documents and helping with code.', tag: 'Assistant' },
          { name: 'ChatGPT', desc: 'General-purpose assistant for explanations, brainstorming and practice questions.', tag: 'Assistant' },
          { name: 'Gemini', desc: 'Google\'s assistant, integrated with Google Docs, Drive and Gmail.', tag: 'Assistant' },
          { name: 'Perplexity', desc: 'Answers questions with cited web sources; useful for research starting points.', tag: 'Research' },
          { name: 'NotebookLM', desc: 'Upload your notes or textbooks and ask questions grounded in your own material.', tag: 'Study' },
          { name: 'Consensus / Elicit', desc: 'Search and summarise academic papers for literature reviews.', tag: 'Research' },
        ]},
        { id: 'coding', title: 'AI Tools for Coding', items: [
          { name: 'GitHub Copilot', desc: 'Code suggestions inside your editor; free for verified students through GitHub Education.', tag: 'Coding' },
          { name: 'Claude Code', desc: 'An AI coding agent that reads your project and makes multi-file changes from the terminal or desktop.', tag: 'Coding' },
          { name: 'Cursor', desc: 'AI-first code editor that can edit across files and explain codebases.', tag: 'Coding' },
          { name: 'Replit', desc: 'Browser-based coding with an AI assistant; good for quick prototypes.', tag: 'Coding' },
          { name: 'v0 / Bolt', desc: 'Generate web UI and full-stack starters from a text prompt.', tag: 'Prototyping' },
        ]},
        { id: 'writing', title: 'Writing & Language Tools', items: [
          { name: 'Grammarly', desc: 'Grammar, clarity and tone suggestions for assignments and emails.', tag: 'Writing' },
          { name: 'QuillBot', desc: 'Paraphrasing and summarising to help you understand difficult text.', tag: 'Writing' },
          { name: 'DeepL', desc: 'High-quality translation for reading sources in other languages.', tag: 'Language' },
        ]},
        { id: 'presentations', title: 'Presentation & Design Tools', items: [
          { name: 'Canva', desc: 'Design posters, slides and social posts with built-in AI features.', tag: 'Design' },
          { name: 'Gamma', desc: 'Create presentation decks from an outline in minutes.', tag: 'Slides' },
          { name: 'Napkin', desc: 'Turns text into diagrams and visuals for reports and slides.', tag: 'Visuals' },
        ]},
        { id: 'productivity', title: 'Productivity & Notes', items: [
          { name: 'Notion AI', desc: 'Organise notes, plan projects and summarise pages.', tag: 'Notes' },
          { name: 'Otter.ai', desc: 'Records and transcribes lectures and meetings.', tag: 'Transcription' },
          { name: 'Google Gemini in Workspace', desc: 'Summarise docs and draft emails inside Google tools.', tag: 'Productivity' },
        ]},
        { id: 'rules', title: 'How to Use AI Without Breaking College Rules', steps: [
          'Check your college and course AI policy before using AI for graded work.',
          'Use AI to understand and practise, not to submit work you did not do.',
          'Verify facts and citations; AI tools can be confidently wrong.',
          'Write your own final answer and be ready to explain every line in a viva.',
          'Declare AI use where your college asks you to.',
        ]},
      ]}
      faqs={[
        { q: 'What is the best AI tool for students?', a: 'It depends on the task. General assistants like Claude, ChatGPT and Gemini cover most study needs; GitHub Copilot and Claude Code help with coding; NotebookLM is great for studying from your own notes.' },
        { q: 'Are there free AI tools for students?', a: 'Yes. Most tools on this list offer free tiers, and some, like GitHub Copilot through GitHub Education, offer free access to verified students. Check each tool\'s current plans.' },
        { q: 'Is using AI for assignments cheating?', a: 'It depends on your college\'s policy. Using AI to learn, brainstorm and check your work is usually allowed; submitting AI-written work as your own usually is not. Always check the rules.' },
        { q: 'Which AI tool is best for coding projects?', a: 'GitHub Copilot is great for in-editor suggestions, while agentic tools like Claude Code and Cursor can make larger multi-file changes. Many students use one of each.' },
        { q: 'Where can I learn to use AI tools properly?', a: 'Prompt Techies runs hands-on AI workshops and bootcamps for colleges, covering prompt engineering, AI-assisted coding and building real AI projects.' },
      ]}
      cta={{ title: 'Learn AI the hands-on way', text: 'Prompt Techies runs practical AI workshops at colleges: prompt engineering, AI-assisted coding and building real projects.' }}
      related={[
        { href: '/final-year-ai-project-ideas', label: 'Final year AI project ideas' },
        { href: '/prompt-engineering-for-beginners', label: 'Prompt engineering for beginners' },
        { href: '/hackathon-ideas', label: '50+ hackathon ideas' },
        { href: '/programs', label: 'Our AI programs' },
      ]}
    />
  );
}
