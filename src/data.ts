// Every fact on the website and in the CV comes from this file.
export const me = {
  name: "Emmanuel Nduka Eze",
  role: "Software Engineer, Full-Stack Developer and AI Engineer",
  location: "Lagos, Nigeria (UTC+1)",
  email: "ndukanice@gmail.com",
  website: "https://emmanuel-nduka-eze.vercel.app",
  linkedin: "https://www.linkedin.com/in/emmanuel-nduka-2583b3236",
  github: "https://github.com/ndukanice",
};

export const summary =
  "Full-stack software and AI engineer who builds LLM apps, RAG search, machine learning models and the web apps around them, mostly in Python and TypeScript. Built and deployed a support agent, a CV matcher and a constitution search tool, with automated tests behind each. Over ten years in customer support and sales before tech, six of them leading a support team. Finishing a software development degree at BYU-Idaho and looking for remote work.";

export type Project = {
  name: string;
  team?: string;
  story: string[]; // paragraphs shown on the website
  stack: string[];
  live?: string;
  code: string;
  image?: { src: string; alt: string; position?: string };
  cv: string; // shorter version for the CV
};

export const projects: Project[] = [
  {
    name: "VoltHaven Support",
    story: [
      "I spent years answering customers, so I built the support assistant I'd have wanted beside me. It works for a made-up gadget shop in Lagos: it answers policy questions, looks up orders, opens tickets, and passes the chat to a person when it should.",
      "The part I cared about most was privacy. A guest who gives the wrong email can't see someone's order, however nicely they ask the AI, because the code does that check and not the prompt. I also wrote 25 tests of how the assistant behaves. One run caught three problems my ordinary tests had missed."
    ],
    stack: ["Next.js", "TypeScript", "Gemini", "Postgres + pgvector", "Playwright"],
    live: "https://volthaven-support.vercel.app",
    code: "https://github.com/ndukanice/volthaven-support",
    image: { src: "/projects/volthaven.png", alt: "The VoltHaven shop with its support chat open, listing a customer's two orders", position: "100% 50%" },
    cv: "AI support agent that looks up orders, opens tickets and hands over to a person. Access rules live in code, backed by 25 evaluation tests plus unit, database and browser tests.",
  },
  {
    name: "AI Job Matcher",
    story: [
      "Paste your CV and a job advert. It scores the match, lists the skills you're missing, suggests edits and drafts a cover letter. If one AI model is busy, it tries the next, so you still get an answer."
    ],
    stack: ["Next.js", "TypeScript", "Gemini", "Supabase", "Vitest"],
    live: "https://job-matcher-iota-eight.vercel.app",
    code: "https://github.com/ndukanice/job-matcher",
    image: { src: "/projects/job-matcher.png", alt: "Job Matcher showing a 78 percent match with matched and missing skills", position: "50% 84%" },
    cv: "Scores a CV against a job description, with missing skills, suggested edits and a cover letter draft. Validated model output and automatic fallback between models.",
  },
  {
    name: "Customer Churn Dashboard",
    story: [
      "Which customers are about to leave, and what is each one worth? I trained three models on telecom data to find out. The simplest one, logistic regression, caught the most: about 8 in 10 of the customers who left. The trade-off is that around half the people it flags would have stayed.",
    ],
    stack: ["Python", "scikit-learn", "XGBoost", "pandas", "Streamlit"],
    live: "https://my-2nddatascienceproject-oct-2025-kqbmrnh9xezdotsngd3hpz.streamlit.app",
    code: "https://github.com/ndukanice/My-_2nd_Data_Science_Project-Oct-2025",
    image: { src: "/projects/churn.png", alt: "Dashboard comparing how well three models predict which customers will leave" },
    cv: "Predicts which customers will leave and estimates their lifetime value. Compared three models on held-out data; logistic regression found 80% of the customers who left (AUC 0.85).",
  },
  {
    name: "KnowYourRight NG",
    story: [
      "How old must you be to run for president of Nigeria? Thirty-five, says Section 131. Ask the Constitution a question in plain English and this finds the answer, then lets you open the passages it searched. It's for learning, not legal advice."
    ],
    stack: ["Next.js", "TypeScript", "Supabase pgvector", "Gemini"],
    live: "https://knowyourright-ng.vercel.app",
    code: "https://github.com/ndukanice/knowyourright-ng",
    image: { src: "/projects/knowyourright.png", alt: "KnowYourRight NG answering how old you must be to run for president, citing Section 131", position: "50% 0%" },
    cv: "Retrieval-augmented question answering over 492 passages of the Nigerian Constitution, with the source passages shown for each answer.",
  },
  {
    name: "Multi-Model Chatbot",
    story: [
      "Ask one question and models from NVIDIA, Claude and OpenRouter answer side by side, each with the time it took. I wrote the backend in Python with FastAPI. When one model fails, the others still answer.",
    ],
    stack: ["Python", "FastAPI", "JavaScript", "Vercel"],
    live: "https://multimodelschatbot.vercel.app",
    code: "https://github.com/ndukanice/Multi-model-chatbot",
    image: { src: "/projects/chatbot.png", alt: "NVIDIA and Claude models answering the same question side by side" },
    cv: "Python API that sends one question to NVIDIA, Claude and OpenRouter models in parallel and compares answers and response times. One failed model doesn't stop the others.",
  },
  {
    name: "TriageGuard",
    story: [
      "A prototype that suggests how urgent a patient's case is. I didn't want to take the AI's word for it, so the code removes any source it cites but never looked up, and raises the urgency when vital signs are critical. It's a demo, not a medical device."
    ],
    stack: ["React", "TypeScript", "Express", "RAG"],
    live: "https://triageguard.onrender.com",
    code: "https://github.com/ndukanice/TRIAGEGUARD",
    image: { src: "/projects/triageguard.png", alt: "TriageGuard's intake form for symptoms, history and vital signs" },
    cv: "Triage prototype that verifies the model in code: unsupported citations are dropped and critical vital signs raise the urgency. Evaluated on 16 synthetic cases.",
  },
  {
    name: "Sacrament Meetings",
    story: [
      "Helps church leaders plan the weekly meeting and print the programme. Anyone can read a programme, but only leaders who sign in can change one."
    ],
    stack: ["Next.js", "TypeScript", "Neon", "Auth.js"],
    live: "https://sacrament-meeting-azure.vercel.app",
    code: "https://github.com/ndukanice/sacrament-meetings",
    image: { src: "/projects/sacrament.png", alt: "The Sacrament Meetings home page" },
    cv: "Meeting planner with public programme pages and sign-in for editors.",
  },
  {
    name: "ShelfShare",
    team: "Team of 4",
    story: [
      "Neighbours list things they own and borrow from each other. Four of us built it. I did the borrow requests and the steps where an owner approves or declines, then tested all 11 pages for accessibility and fixed the colour contrast and keyboard links."
    ],
    stack: ["Next.js", "TypeScript", "Neon", "Auth.js"],
    code: "https://github.com/redheadw/team8shelfshare",
    cv: "Lending library built by a team of four. I built borrow requests and owner approvals, and raised colour contrast to WCAG AAA across 11 pages.",
  },
];

export const jobs = [
  {
    title: "Software Engineer Intern",
    company: "IntelliVerse (remote)",
    dates: "Jul 2026 – Oct 2026",
    points: [
      "Built a chatbot that sends one prompt to several AI models (Mistral, NVIDIA, xAI Grok) and shows the answers side by side.",
      "Wrote the Node.js backend that calls every provider in parallel, with timeouts and error handling so a slow or failing model never blocks the rest.",
      "Built the interface in HTML, CSS and JavaScript and deployed it on Vercel, with API keys kept in environment variables.",
    ],
  },
  {
    title: "AI Engineer / Data Quality Specialist",
    company: "Pioneer Artificial Intelligence Academy (remote, US)",
    dates: "Jan 2025 – Present",
    points: [
      "Built a customer churn and lifetime value model, comparing Logistic Regression, Random Forest and XGBoost, to flag customers likely to leave.",
      "Red-teamed the \"Eliza AI\" assistant: wrote prompts to catch it drifting off topic or ignoring instructions, then reported what broke and why.",
      "Review and clean AI training data with SQL and Excel before it goes into models, and help maintain the team's data quality checklist.",
      "Turn model results into short reports and dashboards for non-technical teams.",
    ],
  },
  {
    title: "Data Entry Specialist and Image Auditor",
    company: "Springboard (contract, remote, US)",
    dates: "Jul 2024 – Jun 2025",
    points: ["Indexed and audited historical records for FamilySearch, checking images and metadata for mistakes before they were published."],
  },
  {
    title: "Sales Support Manager",
    company: "BennyGlobal Integrated Services (remote)",
    dates: "Mar 2022 – Feb 2024",
    points: [
      "Supported customers by phone, email and chat, and wrote the training material new staff used to get up to speed.",
      "Ran campaign follow-ups that contributed about NGN 8M in revenue.",
    ],
  },
  {
    title: "Assistant Manager, Customer Support",
    company: "Forever Living Products Nigeria",
    dates: "Feb 2010 – Jan 2016",
    points: ["Led the customer service team, ran quarterly training and resolved escalated complaints by email, SMS, chat and phone."],
  },
];

export const otherJobs = [
  ["Business Development Manager, BennyGlobal", "Nov 2017 – Dec 2018"],
  ["Administrative Assistant, Bountiful Empire", "Feb 2016 – Oct 2017"],
  ["Sales Supervisor, Forever Living Products Nigeria", "Jan 2009 – Jan 2010"],
];

export const education = [
  ["B.S. Software Development, Brigham Young University-Idaho", "Expected 2027"],
  ["B.Sc. Economics, University of Ibadan", "2016"],
];

export const coursework = "Full-Stack Web Development (Next.js), Software Testing, Web Services (REST APIs)";

export const certifications = [
  "Associate AI Engineer for Developers, DataCamp (Dec 2025)",
  "Retrieval Augmented Generation, DeepLearning.AI (Dec 2025)",
  "IBM Data Science Professional, Coursera (Nov 2025)",
  "AWS Cloud Practitioner, Coursera (Jun 2025)",
  "Google IT Automation with Python, Coursera (Apr 2025)",
];

export const skills = [
  ["Programming languages", "Python, TypeScript, JavaScript, C#, SQL"],
  ["AI", "LLM APIs (Claude, Gemini, NVIDIA, Mistral, OpenRouter, xAI), RAG, tool use, prompt engineering, evaluation tests, red-teaming"],
  ["Machine learning and data", "pandas, scikit-learn, XGBoost, Streamlit, Plotly, Excel"],
  ["Full-stack web", "React, Next.js, Node.js, Express, FastAPI, Flask, REST APIs, OpenAPI, Tailwind CSS"],
  ["Databases", "PostgreSQL, Supabase, Neon, pgvector, MongoDB"],
  ["Testing and tools", "Vitest, Playwright, Postman, Squash, GitHub Actions, Git, Docker, AWS, Vercel, Claude Code"],
  ["Spoken languages", "English and French, both fluent"],
];
