# Portfolio page map: Talha Rusman

Use this to design the site page by page. All text below is the real text on the site today. Design with it; do not invent projects, numbers, links, jobs or testimonials.

## 1. Site overview

Owner: Talha Rusman, Full-Stack Developer | AI Engineer. BS Artificial Intelligence, FAST-NUCES, Karachi, Pakistan.

| # | Page | Address | Menu label | Current style |
|---|---|---|---|---|
| 1 | Home | `/` | Home | New (dark/light, emerald) |
| 2 | About | `/about` | About | New |
| 3 | Projects | `/projects` | Projects | New |
| 4 | Expertise | `/skills` | Expertise | New |
| 5 | Experience | `/experience` | Experience | Old |
| 6 | Resume | `/resume` | Resume | Old |
| 7 | Contact | `/contact` | Contact | Old |
| 8 | Case study (6 pages) | `/projects/<name>` | none | Old |
| 9 | Page not found | any wrong address | none | Old |

### On every page

**Header (stays at the top):** name "TALHA RUSMAN" (goes to Home), the 7 menu links, current page underlined, light/dark button. On phones and tablets the links move into a menu button.

**Footer:** name, role, education; the 7 menu links; LinkedIn, GitHub, Email.

- Email: talharusman2004@gmail.com
- LinkedIn: https://www.linkedin.com/in/talharusman/
- GitHub: https://github.com/talharusman
- Never show a phone number.

### Current look

- Dark: background `#090D0C`, cards `#111716`, text `#F4F7F6`, accent `#149E7E`.
- Light: background `#F4F7F5`, cards `#FFFFFF`, text `#0B1412`, accent `#0F8A6D`.
- Fonts on the new pages: Space Grotesk (headings), Plus Jakarta Sans (text), JetBrains Mono (labels and tags).
- Effects: faint 48px grid, film grain, a glow that follows the mouse, corner brackets on cards.

## 2. How the pages connect

| From | Button or link | Goes to |
|---|---|---|
| Home | Explore My Work | Projects |
| Home | Get In Touch | Contact |
| Home | Download Resume | Resume |
| Home | Start a conversation | Contact |
| About | Next: Explore Selected Projects | Projects |
| About | Get In Touch | Contact |
| Projects | Next: Explore My Expertise | Expertise |
| Projects | Get In Touch | Contact |
| Projects | View full case study (inside the side panel) | Case study |
| Expertise | Open the case study (after picking a project) | Case study |
| Expertise | Next: View My Experience | Experience |
| Expertise | Get In Touch | Contact |
| Experience | Start a conversation | Contact |
| Resume | Download Resume | PDF file |
| Resume | View Case Study (Fake Job project only) | Case study |
| Case study | Previous / Next Project | Other case studies |
| Case study | Back to All Projects | Projects |

Main reading path: Home → About → Projects → Expertise → Experience → Contact.

## 3. Page by page

### Page 1: Home (`/`)

**Section 1, Hero**
- Label: "Full-Stack Developer / AI Engineer"
- Headline: "I build intelligent software that solves real problems."
- Text: "I work across full-stack engineering and artificial intelligence — designing scalable applications, intelligent systems, and practical AI-powered products from architecture to deployment."
- Buttons: Explore My Work, Get In Touch, Download Resume
- Right side: cut-out portrait photo, floating tags (Python, Next.js, FastAPI), caption with name and role

**Section 2, Overview strip:** 4 items with icons: Full-Stack Development, AI / Machine Learning, Backend Engineering, Intelligent Applications

**Section 3, Technology ticker:** slowly scrolling line of technology names

**Section 4, Engineering capabilities:** 3 cards
- AI & Machine Learning: Python, Machine Learning, Deep Learning, NLP, Computer Vision, Scikit-learn, TensorFlow / Keras
- Full-Stack Development: React, Next.js, TypeScript, JavaScript, Tailwind CSS, FastAPI, Node.js, Express
- Data & Infrastructure: SQL, MySQL, Supabase, Docker, Git, REST APIs, Redis

**Section 5, Contact block**
- Headline: "Have a challenging idea? Let’s build it."
- Text: "Whether it’s an intelligent application, a scalable backend, or an AI-powered product, I’m interested in building meaningful software."
- Large button: Start a conversation
- 3 cards: Email (with Copy button), LinkedIn, GitHub

### Page 2: About (`/about`)

**Section 1, Hero**
- Label: "About me // Engineering mindset"
- Headline: "Engineering is more than writing code. It’s about solving the right problems."
- Text: "I’m a Full-Stack Developer and AI Engineer interested in building complete software systems that combine intelligent models, reliable backend infrastructure, and thoughtful user experiences."
- Right side: interactive "System Blueprint" with 3 layers: Interface (Thoughtful User Experiences), Infrastructure (Reliable Backend Systems), Intelligence (Practical AI & ML Models)

**Section 2, My background**
- "I’m studying Artificial Intelligence at FAST-NUCES in Karachi, working toward a BS in Artificial Intelligence."
- "The degree is where my two interests meet: building machine learning systems, and building the software around them. I’m drawn to AI engineering and full-stack development in equal measure, and the projects in this portfolio sit across both."
- 3 facts: Degree (BS Artificial Intelligence), University (FAST-NUCES, Karachi), Focus (AI engineering and full-stack development)

**Section 3, Engineering philosophy:** 4 cards
1. Build with purpose: I focus on building software that solves real problems rather than creating technology without practical value.
2. Understand the system: I believe in understanding architecture, data flow, APIs, infrastructure, and how different components work together.
3. Make AI practical: I focus on implementing AI and machine learning in useful applications rather than treating models as isolated experiments.
4. Continuous improvement: I continuously improve my engineering skills through experimentation, development, and problem-solving.

**Section 4, Areas of interest:** filter (All, AI & ML, Systems & Product) over: Artificial Intelligence, Applied Machine Learning, Deep Learning, Backend Architecture, Full-Stack Product Development, Computer Vision, Intelligent Automation

**Section 5, Leadership:** 4 cards
- Head of AI Module, PROCOM’26 AI Grand Prix
- AI Division Leadership, Robotics and Automation Society
- Second Place, Web Hunt
- Competitive programming and problem-solving, 400+ LeetCode problems solved

**Section 6, Closing card:** "Continue exploring" / "Ready to inspect the architecture in production?"

### Page 3: Projects (`/projects`)

**Section 1, Hero**
- Label: "Selected engineering work", right side "03 // Archive & case studies"
- Headline: "Thoughtfully engineered. Built to solve real problems."
- 3 stats: Systems shipped 06, Core domains AI / ML / Full-Stack, Architecture Production-ready
- Text: "A collection of intelligent applications, full-stack products, machine learning systems, and backend engineering projects."

**Section 2, Control bar:** category tabs with counts (All Projects 6, AI / ML 4, Full-Stack 4, Backend Systems 1, Deep Learning 2, Research 0), search by technology, switch between card grid and table list

**Section 3, Featured project:** large card for Secure AI Banking Gateway with architecture flow diagram

**Section 4, Project cards (or table):** the other 5. Each card: number, category, flow diagram, title, summary, layer count, technology tags, "Inspect system architecture". No GitHub or demo links exist yet.

**Pop-up side panel** (opens from any card): Problem statement, System architecture, Engineering decisions, Measured impact (still "To be added"), Tech stack, View full case study

**Section 5, Closing card**

#### The 6 projects

| Project | Category | Summary | Stack |
|---|---|---|---|
| Secure AI Banking Gateway | AI Engineering / Backend Systems | A secure AI gateway that processes sensitive banking requests through local AI infrastructure while routing suitable non-sensitive requests to cloud AI services. | FastAPI, Qwen2.5, LoRA, GGUF, llama.cpp, JWT, Rate limiting, Data redaction |
| Next Best Offer Recommendation System | Machine Learning / Data Engineering | A recommendation pipeline that analyzes customer transaction and product data to generate personalized product recommendations. | Python, SQL Server, PyODBC, StandardScaler, PCA, KMeans |
| Super Tic-Tac-Toe AI | AI / Full-Stack Development | An intelligent Super Tic-Tac-Toe application with nine interconnected boards and an AI opponent. | Python, FastAPI, HTML, CSS, JavaScript, Minimax, Alpha-Beta pruning |
| Fake Job Posting Prediction | Machine Learning / Full-Stack | An intelligent application that analyzes job descriptions and predicts whether a job posting may be fraudulent. | TF-IDF, SMOTE, Keras, Flask, React, Docker |
| Real Estate Marketplace | Full-Stack Engineering | A full-stack real estate marketplace designed to connect users with property listings and modern transaction workflows. | Next.js, TypeScript, Tailwind CSS, Prisma, Supabase, Kinde, Stripe |
| Smart Healthcare Management System | Full-Stack Engineering | A healthcare management application built around structured patient and operational workflows. | React, Next.js, Node.js, Express, MySQL, JWT, REST APIs |

### Page 4: Expertise (`/skills`)

**Section 1, Hero**
- Label: "Technical stack // Capability matrix", right side "04 // Expertise"
- Headline: "The technologies behind what I build."
- 3 stats: Core domains 05, Technologies 47, Shipped systems 06
- Text: "My work combines software engineering, intelligent systems, data processing, and application architecture."
- Legend: green border = used in a project; "Applied in" = those projects

**Section 2, Project filter:** All technologies + the 6 projects. Picking one highlights its technologies and fades the others.

**Sections 3 to 7, one per domain** (title on the left stays while scrolling; card on the right)

| Domain | Description | Technologies |
|---|---|---|
| 01 AI & Machine Learning (13) | Building, training and evaluating machine learning and deep learning models. | Python, NumPy, Pandas, Scikit-learn, PyTorch, TensorFlow, Keras, NLP, Machine Learning, Deep Learning, Computer Vision, Model Evaluation, Feature Engineering |
| 02 Full-Stack Development (10) | The interfaces, the servers behind them and the APIs between. | React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Node.js, Express.js, FastAPI |
| 03 Backend & System Engineering (9) | Services, authentication, data handling and AI integration behind the interface. | REST APIs, Authentication, JWT, API Integration, Database Design, Backend Architecture, Data Processing, Prompt Engineering, AI Integration |
| 04 Databases & Infrastructure (8) | Where data lives, and how applications are packaged and versioned. | MySQL, SQL Server, Supabase, Redis, Prisma, Docker, Git, GitHub |
| 05 Engineering Concepts (7) | The fundamentals the rest of the work rests on. | Data Structures and Algorithms, Object-Oriented Programming, Software Design, Model Deployment, System Integration, Debugging, Performance Optimization |

**Pop-up bottom panel:** click a technology to see its domain and projects.

**Section 8, Closing card**

### Page 5: Experience (`/experience`)

**Section 1, Title:** "Where I’ve applied my skills."

**Section 2, Technical experience** (timeline)

1. **Bank Alfalah Limited**, AI/ML Intern, IT Big Data Department, Jun 2026 – Jul 2026, Karachi
   - Designed and deployed the Secure AI Banking Gateway, a privacy-aware FastAPI service that routes sensitive requests between local and cloud LLMs.
   - Built NLP detection and redaction, RAG, JWT authentication, rate limiting, conversation memory, and OpenAI-compatible APIs.
   - Fine-tuned Qwen 2.5 0.5B with LoRA on 5,000 banking-support examples: eval loss 0.1885, perplexity 1.2074.
   - Converted the model to GGUF and deployed it through llama.cpp for CPU-based local inference.
   - Tags: FastAPI, Qwen 2.5, LoRA, GGUF, llama.cpp, RAG, JWT
2. **Freelance**, Full Stack Developer (Contract), Jun 2025 – Aug 2025, Remote
   - Next.js, React and API development for client projects.
   - Delivered 3 production-ready full-stack applications using Next.js 14 and REST APIs; achieved 90+ Lighthouse scores and a 40% LCP improvement through code splitting and lazy loading.
   - Implemented Stripe payment flows, OAuth 2.0 authentication, and third-party API integrations; delivered all client projects on time through Agile sprints.
   - Tags: Next.js 14, React, REST APIs, Stripe, OAuth 2.0
3. **FAST-NUCES**, Teaching Assistant, Programming Fundamentals, Jan 2025 – Dec 2025, Karachi
   - Mentored 50+ students in C++ and algorithms; designed 15+ assignments, improving the class average by 20%.
   - Tags: C++

**Section 3, Leadership & activities** (no dates yet)

1. **PROCOM’26 AI Grand Prix**, Head of AI Module
   - Led the AI module for an F1-themed machine learning competition involving 35 teams.
   - Responsibilities: Competition planning, AI module coordination, Technical collaboration, Team coordination
   - Led an AI competition track evaluating ML solutions from 50+ participants across Pakistan.
2. **Robotics and Automation Society**, AI Division Leadership
   - Leadership role in the society’s AI division at FAST-NUCES.
   - Organized university-wide AI/ML workshops and inter-university hackathons
   - Grew technical community engagement by 150%.

**Section 4, Achievements:** Second Place (Web Hunt), 400+ problems solved (LeetCode), Six badges (LeetCode)

**Section 5, Contact block** (same as Home section 5)

### Page 6: Resume (`/resume`)

1. **Title:** "My professional journey, at a glance."
2. **Download Resume button**
3. **Professional introduction:** "Full-Stack AI Engineer and final-year BS Artificial Intelligence student building LLM, NLP, and computer vision systems with production-style APIs and web applications. Fine-tuned Qwen 2.5 with LoRA and deployed a FastAPI banking gateway at Bank Alfalah; delivered 3 production-ready Next.js applications with REST APIs, Stripe, and OAuth 2.0."
4. **Education:** Bachelor of Science in Artificial Intelligence, FAST National University of Computer and Emerging Sciences (NUCES), Karachi, Aug 2023 – May 2027. Coursework: Machine Learning, Artificial Intelligence, Data Structures & Algorithms, Database Systems, Operating Systems, Software Engineering
5. **Technical skills**
   - Languages: Python, C/C++, JavaScript (ES6+), TypeScript, SQL
   - AI/ML: PyTorch, TensorFlow, Scikit-Learn, Transformers, LoRA, RAG, OpenCV, MediaPipe, llama.cpp
   - Web & Data: React, Next.js, FastAPI, Node.js, Express.js, PostgreSQL, MySQL, MongoDB, Supabase
   - Tools: Docker, Git, Linux, Vercel, Stripe, Postman, Jupyter, Pandas, NumPy, Prisma ORM
6. **Projects** (from the resume, different from the Projects page)
   - AI Grand Prix Competition Platform, Dec 2025 (Next.js, FastAPI, PostgreSQL, WebSockets, JWT): Architected a full-stack platform for 50+ participants; automated code evaluation reduced manual scoring by 80%, with a real-time WebSocket leaderboard at sub-100ms latency. Designed a normalized PostgreSQL schema, role-based JWT authentication, and responsive dashboards for 3 user types.
   - ZeroController: Real-Time Body-Controlled 2D Fighting Game, May 2026 (PyTorch, MediaPipe, OpenCV, ST-GCN): Built a webcam-controlled fighting game with a custom ST-GCN recognizing 9 combat actions at ≤35ms CPU inference and 30 FPS. Collected and labeled 631 skeleton sequences.
   - Fake Job Posting Detection System, Dec 2025 (Python, Flask, React.js, Scikit-Learn, TF-IDF, SMOTE): Real-time job classification at sub-200ms inference; 94% accuracy on 18K+ job listings.
   - Hospital Management System, Nov 2025 (Next.js, Node.js, Express.js, MySQL, JWT, RBAC): 5 JWT-secured portals supporting 100+ concurrent sessions; 15+ normalized MySQL tables.
7. **Technical experience, Leadership, Achievements:** same content as the Experience page
8. **PDF preview** of the resume

### Page 7: Contact (`/contact`)

1. **Title:** label "Let’s connect", headline "Have something interesting to build?", text "I’m always interested in meaningful engineering challenges, AI-powered products, and opportunities to collaborate."
2. **Contact information:** Email, LinkedIn, GitHub, Location (Karachi, Pakistan)
3. **Send a message:** form with Name, Email, Subject, Message, button "Send Message". Design these states too: sending, error on a field, sent, form not set up.
4. **Closing line:** "Good software starts with a good conversation."

### Page 8: Case study (`/projects/<name>`), one design for all 6

1. **Intro:** category, title, summary, discipline, stack, GitHub link ("Link to be added"), main image (no screenshots yet)
2. **The problem:** statement, why it mattered, other approaches
3. **The solution:** summary, key points, my contribution
4. **System architecture:** layered diagram, marked "Draft"
5. **Technical implementation:** each part with its role and technologies
6. **Engineering challenges**
7. **Results and learnings**
8. **Project gallery:** 3 image places
9. **Previous / All projects / Next**

Missing for all 6 projects (design a "To be added" state): why it mattered, other approaches, your contribution, challenges, results, learnings, screenshots.

### Page 9: Page not found

Title "Page not found", a short explanation, button "Go to Home".

## 4. Things to decide in the redesign

- Pages 5 to 9, and the footer, still use the old style. Design them in the same style as the first 4.
- The Home contact block and the closing card are two different endings. Pick one for all pages, or decide which page gets which.
- The Resume page lists projects (AI Grand Prix Platform, ZeroController, Hospital Management System) that are not on the Projects page.
- Fake Job Posting: the Projects page says Keras and Docker; the resume says Scikit-Learn and neither.
- Robotics and Automation Society: the site says "AI Division Leadership"; the resume says "Head".
- Check the LeetCode numbers before publishing.
