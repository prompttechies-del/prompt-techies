import GuidePage from "@/components/GuidePage";
import { buildMetadata } from '@/lib/seo';

const PATH = '/prompt-engineering-for-beginners';
const TITLE = 'Prompt Engineering for Beginners: 7 Techniques + Examples';
const DESC = 'Learn prompt engineering from scratch: the parts of a good prompt, 7 techniques with examples, prompts for students, common mistakes and practice exercises.';

export const metadata = buildMetadata({
  title: TITLE, description: DESC, path: PATH,
  keywords: ['prompt engineering for beginners', 'learn prompt engineering', 'prompt engineering examples', 'prompt engineering techniques', 'how to write AI prompts', 'AI prompts for students'],
});

export default function Page() {
  return (
    <GuidePage
      path={PATH} title={TITLE} description={DESC}
      published="2026-12-29" updated="2026-12-29"
      eyebrow="Beginner guide · No coding needed"
      h1="Prompt Engineering for" h1Accent="Beginners"
      question="What is prompt engineering?"
      answer="Prompt engineering is the skill of writing clear instructions so an AI model such as Claude, ChatGPT or Gemini gives you a useful answer. A good prompt states the task, gives background, sets limits and describes the output you want. You then check the result and improve the prompt. You do not need to code to start."
      intro="The same AI tool can give one student a vague paragraph and another a ready-to-use study plan. The difference is usually the prompt. This guide covers the basics, with examples you can copy into any AI assistant and change for your own subject."
      sections={[
        { id: 'parts', title: 'The Parts of a Good Prompt', intro: 'You will not need all of these every time. Add the ones that would change the answer.', items: [
          { name: 'Task', desc: 'Say exactly what you want, starting with a verb: explain, compare, list, rewrite, debug.', meta: 'Example: “Compare TCP and UDP.”' },
          { name: 'Context', desc: 'Share what the AI cannot guess: your level, your course, your goal and who will read the answer.', meta: 'Example: “I am a second-year CSE student revising for a semester exam.”' },
          { name: 'Constraints', desc: 'Set the limits: length, tone, tools you can use and things to leave out.', meta: 'Example: “Under 150 words. No formulas.”' },
          { name: 'Output format', desc: 'Describe the shape of the answer, such as a table, steps, bullet points or code only.', meta: 'Example: “A table with 3 columns: feature, TCP, UDP.”' },
        ]},
        { id: 'before-after', title: 'One Prompt, Before and After', items: [
          { name: 'Before', desc: '“Tell me about DBMS normalisation.”', meta: 'The AI has to guess your level, the length and what you need it for.', tag: 'Vague' },
          { name: 'After', desc: '“Explain 1NF, 2NF and 3NF to a second-year CSE student. Use one student-course table and normalise it step by step. End with 3 practice questions, without answers.”', meta: 'The level, example, structure and ending are all clear.', tag: 'Clear' },
        ]},
        { id: 'techniques', title: '7 Prompt Engineering Techniques With Examples', items: [
          { name: '1. Be specific', desc: 'Replace general words with exact ones. “Short” could mean anything; “5 bullet points” cannot.', meta: 'Try: “Give 5 bullet points on deadlock, one line each.”' },
          { name: '2. Show examples (few-shot prompting)', desc: 'Give two or three samples of input and output when you need a particular style or format. The AI follows the pattern.', meta: 'Try: “Bus was late → Transport. Wi-Fi is down → IT. Now label: Library is closed →”' },
          { name: '3. Give a role', desc: 'A role sets the viewpoint and tone. Add what that person should do, not only the job title.', meta: 'Try: “Act as a viva examiner. Ask me one question at a time on my project and wait for my answer.”' },
          { name: '4. Break the work into steps', desc: 'Split a large task into smaller prompts and check each result before moving on.', meta: 'Try: outline first, then one section at a time, then a final edit.' },
          { name: '5. Ask it to work through the problem', desc: 'For maths, logic and debugging, ask for the working as well as the answer, so you can find where it goes wrong.', meta: 'Try: “Solve this step by step, then check the answer with a second method.”' },
          { name: '6. Give it the source', desc: 'Paste your notes or the document and tell the AI to use only that. This reduces made-up answers but does not remove them.', meta: 'Try: “Answer only from the notes below. If it is not there, say so.”' },
          { name: '7. Improve in rounds', desc: 'Treat the first answer as a draft. Say what to keep and what to change instead of starting again.', meta: 'Try: “Keep the structure. Make the second point simpler and add an Indian example.”' },
        ]},
        { id: 'student-prompts', title: 'Prompts for Students to Copy', intro: 'Replace the words in square brackets.', items: [
          { name: 'Learn a topic', desc: '“Teach me [topic] as if I know only [what you know]. Ask me a question after each part and correct my answer before going on.”', tag: 'Study' },
          { name: 'Plan revision', desc: '“I have [number] days and these units: [list]. I am weakest in [unit]. Make a day-by-day plan with [hours] hours a day and one revision day.”', tag: 'Study' },
          { name: 'Debug code', desc: '“This [language] code should [expected result] but it [actual result]. Explain the cause first, then show the smallest fix. Code: [paste]”', tag: 'Coding' },
          { name: 'Test a project idea', desc: '“Here is my project idea: [idea]. List the 5 weakest points an examiner would raise and one way to fix each.”', tag: 'Projects' },
          { name: 'Practise an interview', desc: '“Interview me for a [role] internship. Ask one question at a time. After each answer, tell me one thing to improve.”', tag: 'Careers' },
          { name: 'Prepare a pitch', desc: '“Turn this project summary into a 2-minute hackathon pitch: problem, user, demo, impact. Use plain language. Summary: [paste]”', tag: 'Hackathons' },
        ]},
        { id: 'mistakes', title: 'Common Beginner Mistakes', items: [
          { name: 'Trusting every answer', desc: 'AI can state wrong facts with confidence and invent references. Check anything you will submit or act on.' },
          { name: 'Asking for everything at once', desc: 'Five tasks in one prompt usually means five average answers. Do one at a time.' },
          { name: 'Giving instructions that conflict', desc: '“Very detailed but very short” leaves the AI guessing. Decide which matters more.' },
          { name: 'Sharing private information', desc: 'Do not paste passwords, ID numbers or other people’s personal data into an AI tool.' },
        ]},
        { id: 'practice', title: 'Practise With These 5 Exercises', steps: [
          'Take a question from last year’s paper. Write a one-line prompt, then rewrite it with context, constraints and format. Compare the answers.',
          'Run the same prompt in two AI tools and note where they disagree. Find out which is right.',
          'Write a few-shot prompt with three examples that sorts college complaints into categories. Test it on ten new ones.',
          'Ask an AI to teach you a topic you already know well, and list its mistakes.',
          'Save your five best prompts in a document, with a note on when each one works.',
        ]},
        { id: 'next', title: 'What to Learn Next', steps: [
          'Read the official prompting guides from the makers of the tool you use. They are free and updated as models change.',
          'Learn basic Python, then call an AI model through its API.',
          'Learn how retrieval-augmented generation (RAG) lets an AI answer from your own documents.',
          'Build one small project, such as a chatbot for your syllabus, and test it on real questions.',
        ]},
      ]}
      faqs={[
        { q: 'Can I learn prompt engineering without coding?', a: 'Yes. You can learn the core skill by writing and improving prompts in any AI chat tool. Coding helps later, when you want to build apps that use AI models.' },
        { q: 'How do I start learning prompt engineering?', a: 'Pick one AI tool and one real task, such as revising a subject. Write a prompt with a task, context, constraints and output format, then improve it based on the answer. Regular practice on real tasks teaches more than memorising templates.' },
        { q: 'Is prompt engineering a good career?', a: 'Treat it as a skill that supports a career rather than a job on its own. It is useful in software, data, marketing, design and research, and is strongest when combined with knowledge of that field.' },
        { q: 'What is few-shot prompting?', a: 'Few-shot prompting means giving the AI a few examples of the input and output you want before asking for a new one. Zero-shot prompting means asking without any examples.' },
        { q: 'Do the same prompts work in ChatGPT, Claude and Gemini?', a: 'The basics work in all of them, but answers will differ. Test important prompts in the tool you plan to use, and test again when the model changes.' },
        { q: 'Does Prompt Techies teach prompt engineering?', a: 'Yes. Prompt Techies runs hands-on AI workshops and bootcamps for colleges, covering prompt engineering, AI-assisted coding and building real AI projects.' },
      ]}
      cta={{ title: 'Bring a hands-on AI workshop to your college', text: 'Prompt Techies runs practical AI workshops at colleges: prompt engineering, AI-assisted coding and building real projects.' }}
      related={[
        { href: '/ai-tools-for-students', label: 'Best AI tools for students' },
        { href: '/final-year-ai-project-ideas', label: 'Final year AI project ideas' },
        { href: '/workshops', label: 'AI workshops for colleges' },
        { href: '/smart-india-hackathon-preparation', label: 'Smart India Hackathon preparation' },
      ]}
    />
  );
}
