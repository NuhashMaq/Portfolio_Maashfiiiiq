# Mashfiq Naushad · Portfolio memory and rebuild brief

**Snapshot dated 19 December 2026**<br>
Owner · Mashfiq Naushad<br>
[Source repository](https://github.com/NuhashMaq/Portfolio_Maashfiiiiq) · [Current public address](https://maashfiiiiq.vercel.app)

Use this document to write, design and build a new portfolio for Mashfiq. Sections 1–8 contain reusable public content. Sections 9–13 explain the supporting material, decisions and ideas for the next build. Check current job dates, links and availability before reusing the snapshot. A preview branch and the deployed site can differ.

## 1. Public identity and positioning

| Field | Content |
| --- | --- |
| Full name | Mashfiq Naushad |
| Professional headline | AI Engineer |
| Location | Sylhet, Bangladesh · UTC+6 (Asia/Dhaka) |
| Primary disciplines | Search, learning to rank, retrieval-augmented generation (RAG), LLM evaluation, backend engineering |
| Availability | Open to work · AI engineering positions and internships |
| Languages | Bangla (native), English (professional proficiency) |
| Email | [mashfiq.cse.ruet@gmail.com](mailto:mashfiq.cse.ruet@gmail.com) |
| GitHub | [@NuhashMaq](https://github.com/NuhashMaq) |
| LinkedIn | [Mashfiq Naushad](https://www.linkedin.com/in/mashfiqnaushad/) |
| Instagram | [Personal profile](https://www.instagram.com/__maashfiiiiq__/) |
| Website | https://maashfiiiiq.vercel.app |
| Résumé | [Two-page PDF in this project](public/Resume_Mashfiq_Naushad_AI.pdf) · December 2026 |

### Short homepage copy

Hi, I’m Mashfiq. I build search systems and test how well AI answers real questions. My work spans retrieval, ranking and LLM evaluation.

### Professional introduction

I’m an AI engineer and Computer Science and Engineering student at RUET. I build search systems, test how models behave and use real failures to design regression tests. At Vivasoft, I worked on a system that lets employees search across their project documents and trace answers back to their sources. My research looks at how forecasting models behave across different time horizons and locations.

### Career direction

I’m looking for AI engineering roles and internships where I can build retrieval systems and turn failures in production into regression tests.

An important next step is to own more of the process after deployment. I want to connect evaluation cases to monitoring, latency, cost, data drift and release decisions. Treat these as goals unless a specific project documents that I already operated those systems.

### How to introduce the work

For a hiring manager, lead with the engineering responsibility at Vivasoft or the regression tests at FlyRank. For a search engineer, lead with MLP1, the grouped query split and the small test set. For a research audience, contrast the air quality results at 24 and 72 hours and explain where the traffic experiment was evaluated.

## 2. Education and life outside work

- B.Sc. in Computer Science and Engineering · Rajshahi University of Engineering & Technology (RUET), Bangladesh · 2023 – 2027 (expected).
- Higher Secondary Certificate in Science, Jalalabad Cantonment Public School & College, 2021–2022.
- Bangla (native), English (professional proficiency).
- I read about geopolitics, watch films and travel. At RUET, I’ve also helped bring music and dance to the stage.

Use the degree abbreviation B.Sc. Preserve the expected graduation qualifier until graduation is confirmed. Avoid hardcoding age or an academic year in evergreen copy.

## 3. Professional experience

### Brittoo.xyz · AI/ML Engineer

**Sep 2025 – Present**

I build search for campus rentals. Listing classification and named entity recognition help match a student’s query to the right items. I also built a chatbot for negotiating prices with item owners and added a layer to detect automated threats.

### micro1 · AI Trainer

**Aug 2026 – Present**

I evaluate AI responses for factual accuracy, reasoning, instruction following and safety. I annotate examples, identify recurring errors and explain the changes that would make each answer more reliable.

### FlyRank.ai · Machine Learning Intern

**Jul – Dec 2026**

I turned recurring production errors into regression tests that reviewers could run before release. I worked with other teams to check model fixes against scenarios drawn from actual use.

### Welocalize · AI Trainer

**Apr – Jun 2026**

I assessed LLM responses against quality and safety rubrics. I cited the passages behind each factual or reasoning error and documented a correction.

### Vivasoft Limited · Software Engineering Intern

**Feb – Mar 2026**

I built Go services for the Office Management System, including a worker that refreshed stale wikis in batches of up to 20 projects. I put document and embedding updates in one PostgreSQL transaction to preserve the previous index after a failure. I documented Docker Compose, Nginx routing and the fallback for unavailable embeddings.

The dates overlap. Preserve that chronology. Use the role titles above without inferring work arrangements, compensation, seniority or employment type beyond the title. The existing portfolio includes micro1. The December two-page résumé omits that role. The site retains it so the fuller work record is available. Confirm both current roles before the next launch.

## 4. Projects and case studies

The first four entries form the current homepage selection. The recruiter overview highlights the first six. Each project has a stable ID. Keep source links distinct from live demos. The media paths below refer to the repository root.

### 4.1 · Two-Stage Search Ranking

**Information retrieval** · ID `ranking` · [Source on GitHub](https://github.com/NuhashMaq/MLP1)

Can a learned model put better matches in the first five results? I compared a reranker with a keyword search baseline.

**Implementation**<br>
BM25 retrieves candidates. LightGBM LambdaRank reorders them using lexical and embedding features. I compared four feature sets using BM25, TF-IDF, token overlap and sentence embeddings. FastAPI serves the results to a Streamlit demo.

**Evidence**<br>
NDCG@5 rose from 0.8170 to 0.9905, mean average precision from 0.7931 to 0.9347 and mean reciprocal rank from 0.8333 to 1.0000.

**Limits and next checks**<br>
I split 109 query–document pairs by query. Only 3 of the 12 queries were held out, so this is a small benchmark. A useful next test would include more queries and harder negatives.

**Stack**<br>
Python · LightGBM · BM25 · Sentence Transformers · FastAPI · Streamlit · Docker

**Media and provenance**<br>
[Experiment CSV](https://github.com/NuhashMaq/MLP1/blob/9b9b63648e87b8c78740608d2920ac5d24c3a821/experiments/experiments.csv) · The card compares two NDCG@5 scores on a zero-to-one scale. The screenshot shows the real Streamlit form before a request. NDCG@5 measures how well relevant results are ordered in the top five positions.

- [rank.webp](public/projects/rank.webp) · Streamlit search form with the default query and retrieval depth.

### 4.2 · Office Management System

**Enterprise search** · ID `oms` · [Source on GitHub](https://github.com/NuhashMaq/Vivasoft-OMS-Project)

At Vivasoft, I helped teams find answers across tasks, daily updates and internal wikis while respecting project permissions.

**Implementation**<br>
I used reciprocal rank fusion to combine PostgreSQL full-text results with pgvector matches. The service checks project access before retrieval and cache lookups. Each summary can link back to five source excerpts.

**Evidence**<br>
A worker rebuilds stale wikis in batches of up to 20 projects. Document changes and embedding writes share a transaction, so a failed update preserves the previous index.

**Limits and next checks**<br>
I contributed the search, indexing and deployment work within a larger team project. Access controls and traceable sources were the main design constraints.

**Stack**<br>
Go · PostgreSQL · pgvector · Hugging Face · Docker Compose · Nginx

**Media and provenance**<br>
Vivasoft internship project. The dashboard was captured from the repository’s frontend with local demonstration records. The user, project names and task counts are fictional. Do not present those counts as operating metrics.

- [office.webp](public/projects/office.webp) · Local OMS dashboard with fictional projects and tasks for demonstration.

### 4.3 · EduPredict

**Education technology** · ID `edu` · [Source on GitHub](https://github.com/NuhashMaq/EduPredict)

I built a way for educators to inspect academic risk scores and see which inputs have the most influence.

**Implementation**<br>
A logistic regression model uses attendance, assignments, quizzes, exams and GPA. I vary one input at a time and measure the change in the risk score. The backend logs F1 and ROC AUC for each version.

**Evidence**<br>
A pytest integration test trains two versions, rolls back to the first and checks the active version through FastAPI.

**Limits and next checks**<br>
The sensitivity view explains model behavior. It cannot establish what caused a student’s performance or decide what support they need.

**Stack**<br>
Python · scikit-learn · FastAPI · PostgreSQL · Next.js · pytest

**Media and provenance**<br>
See apps/backend/app/ml/train.py and explain.py in EduPredict. The current implementation uses logistic regression and one-input-at-a-time sensitivity. Retire earlier claims about a LightGBM ensemble and SHAP until code supports them.

- [edu.webp](public/projects/edu.webp) · EduPredict’s landing page, running locally.

### 4.4 · QueueStorm

**Bilingual support** · ID `queue` · [Source on GitHub](https://github.com/NuhashMaq/SUST_HACKATHON_2K26)

For the SUST CSE Carnival 2026 hackathon, I built ticket routing for English and Bangla transaction complaints.

**Implementation**<br>
The service matches complaints to transaction records and applies rules for eight case types. Gemini can edit the reply, agent summary and next steps. The routing decision stays with the rules.

**Evidence**<br>
With Gemini disabled, the regression test matched seven fields on all ten public sample tickets.

**Limits and next checks**<br>
The public samples check predictable behavior. Unseen phrasing, missing records and mixed-language complaints need broader testing.

**Stack**<br>
FastAPI · Pydantic · Gemini API · Python

**Media and provenance**<br>
The screenshot shows the FastAPI schema for POST /analyze-ticket. The ten public cases are regression fixtures. The seven-field check is specific to those fixtures.

- [queue.webp](public/projects/queue.webp) · QueueStorm Investigator API with the ticket analysis request expanded in Swagger UI.

### 4.5 · GemmaSign

**Computer vision** · ID `gesture` · [Source on GitHub](https://github.com/NuhashMaq/GemmaSignApp)

I turned four webcam gestures into spoken phrases and added a cooldown to keep one gesture from repeating.

**Implementation**<br>
MediaPipe extracts hand landmarks. A k-nearest neighbors classifier predicts a gesture. Above 80% confidence, local Gemma 2B and pyttsx3 turn the label into speech. A 50-frame cooldown limits repetitions.

**Evidence**<br>
I trained on 220 of 275 labeled frames. Accuracy on 55 held-out frames was 92.7%, compared with 34.5% for a majority-class baseline.

**Limits and next checks**<br>
This four-gesture prototype has a frame-level test. Generalization to new signers and complete sign language translation remain untested.

**Stack**<br>
OpenCV · MediaPipe · scikit-learn · Gemma 2B · Transformers · pyttsx3

**Media and provenance**<br>
The diagram is a two-dimensional plot of the 21 landmark positions in the first row of data/YES.csv. It is a visualization of sample data. Keep the word “frames” beside the accuracy number.

- [landmarks.svg](public/projects/landmarks.svg) · Hand landmarks plotted from the first YES sample in the project dataset.

### 4.6 · Friction Shield

**Applied language models** · ID `friction` · [Source on GitHub](https://github.com/NuhashMaq/Friction_Hackathon_Project)

What should a purchase analysis service do when the model times out or returns an unreadable answer?

**Implementation**<br>
A FastAPI endpoint requests a risk level, suggested action and explanation from Claude. Pydantic validates the response. Price and category rules provide a fallback when the model call fails.

**Evidence**<br>
The fallback returned the expected risk and action in 12 of 12 simulations across missing credentials, timeouts, HTTP errors and malformed JSON.

**Limits and next checks**<br>
The simulations test failure handling. They do not measure changes in spending behavior.

**Stack**<br>
Python · Claude API · FastAPI · SQLAlchemy · Pydantic

**Media and provenance**<br>
The screenshot is Swagger UI for POST /api/v1/purchase/analyze. The simulated assertions concern fallback risk and action. No user outcome was measured.

- [friction.webp](public/projects/friction.webp) · Friction Shield’s purchase analysis endpoint in the local API documentation.

### 4.7 · Smart Rural Health Assistant

**Bilingual NLP** · ID `health` · Source link pending

A Bangla and English prototype for experimenting with symptom classification and rule-based triage.

**Implementation**<br>
The Streamlit interface sends text to FastAPI. TF-IDF features feed scikit-learn classifiers, followed by severity rules.

**Evidence**<br>
The prototype covers more than 20 disease categories. The diagram shows the processing steps.

**Limits and next checks**<br>
Educational prototype only. Clinical accuracy has not been established. It cannot provide a diagnosis.

**Stack**<br>
Python · FastAPI · Streamlit · scikit-learn · TF-IDF

**Media and provenance**<br>
The archived agroai images depict a plant project. Keep them out of this case study. Use the labeled architecture diagram until the real interface or repository is available. This entry is based on the existing portfolio description.

- [health-flow.svg](public/projects/health-flow.svg) · Architecture diagram of the bilingual classification prototype.

### 4.8 · Conversational Portfolio

**Interactive web** · ID `portfolio` · [Source on GitHub](https://github.com/NuhashMaq/Portfolio_Maashfiiiiq)

I made my work accessible through both a browsable portfolio and a chat interface.

**Implementation**<br>
The site and the assistant share structured project, research and experience records. The server streams answers from Groq. Topic shortcuts also work without a model connection.

**Evidence**<br>
Visitors can inspect the benchmark scope, open screenshots and follow source links without sending a chat message.

**Limits and next checks**<br>
The assistant speaks from my public profile. The project records and résumé are available for verification.

**Stack**<br>
Next.js · TypeScript · React · AI SDK · Groq

**Media and provenance**<br>
This is the current portfolio itself. Its screenshot is a local production build answering a question from the stored ranking record. Preserve the chat as an optional interaction in a future design.

- [conversation.webp](public/projects/conversation.webp) · Portfolio chat showing a search ranking question and the project evidence.

### 4.9 · HoloHype

**Commerce interface** · ID `holo` · Source link pending

I designed a concept storefront with a product catalog, item pages and a shopping cart.

**Implementation**<br>
I broke the shopping journey into reusable React components with responsive layouts and animated transitions.

**Evidence**<br>
The archived screens follow the journey from browsing a product to reviewing a cart and signing in.

**Limits and next checks**<br>
A frontend concept. No conversion or sales results were measured.

**Stack**<br>
Next.js · React · TypeScript · Tailwind CSS · Framer Motion

**Media and provenance**<br>
Screens originally included in the portfolio. No public repository or live URL was confirmed. Review any additional screens before publishing them.

- [holohype-home.png](public/projects/holohype-home.png) · HoloHype catalog
- [holohype-product.png](public/projects/holohype-product.png) · Product view
- [holohype-cart.png](public/projects/holohype-cart.png) · Shopping cart
- [holohype-login.png](public/projects/holohype-login.png) · Sign-in screen

### 4.10 · YouTube UI Clone

**Frontend study** · ID `video` · Source link pending

I recreated a responsive video browsing layout to practice organizing dense visual content.

**Implementation**<br>
Reusable React components handle navigation, thumbnail cards and metadata across viewport sizes.

**Evidence**<br>
The archived homepage shows the arrangement of thumbnails, channel details and navigation.

**Limits and next checks**<br>
An independent interface exercise with no affiliation to YouTube.

**Stack**<br>
React · TypeScript · Tailwind CSS

**Media and provenance**<br>
Archived portfolio screenshot. Give this project secondary placement behind the core search, evaluation and engineering projects.

- [yt-clone-home.png](public/projects/yt-clone-home.png) · Archived video interface study.

## 5. Research

First author of both studies listed under the 8th International Conference on Advances in Civil Engineering (ICACE 2026). The résumé supplies the titles, methods and metrics. Ask for the final proceedings pages, DOI or public manuscripts before adding publication links or a more specific status.

### Air Quality Forecasting in the Dhaka–Chattogram Industrial Corridor Using Transformer-Based Sequence Models

I tested a PyTorch Temporal Fusion Transformer on modeled PM₂.₅ and NO₂ data at 24, 48 and 72 hours.

At 72 hours, PM₂.₅ mean absolute error fell from 12.56 to 11.63 µg/m³ against a persistence baseline. Persistence performed better at 24 hours.

### Urban Traffic Speed Forecasting for Dhaka via DCRNN with Cross-Domain Transfer Learning

I compared a diffusion convolutional recurrent neural network with four baselines on eight METR-LA sensors. I also built a 256-node road graph from OpenStreetMap for transfer to Dhaka.

On METR-LA, 15-minute mean absolute error fell from 7.62 with GRU to 5.39 with DCRNN. The Dhaka graph was a separate transfer experiment.

Keep the modeled air quality data and the forecast horizon in every comparison. Assign the measured traffic error to the eight METR-LA sensors. Do not describe the value as accuracy on the Dhaka road network.

## 6. Technical skills

**Languages**<br>
Python, Go, SQL, TypeScript, JavaScript, Java, C++, C.

**Search & ranking**<br>
BM25, LambdaRank, Sentence Transformers, pgvector, Reciprocal rank fusion, RAG.

**LLMs & NLP**<br>
LLM evaluation, Prompt engineering, Hugging Face Transformers, Claude, Gemini, Named entity recognition.

**Machine learning**<br>
PyTorch, TensorFlow, scikit-learn, LightGBM, pandas, NumPy, OpenCV, MediaPipe.

**Backend & data**<br>
FastAPI, Pydantic, REST APIs, PostgreSQL, SQLAlchemy, Node.js, MySQL.

**Development**<br>
Docker, Nginx, Git, GitHub, pytest, React, Next.js, Streamlit.

When choosing which skills to emphasize, attach them to a project. Examples include PostgreSQL transactions in OMS, query-grouped validation in MLP1, API rollback testing in EduPredict, and schema validation in Friction Shield.

## 7. Leadership and event production

- Vice President (Technical) · Onuronon · RUET Cultural Club.
- Joint Secretary · Ovijatrik · RUET Adventure Club.
- General Secretary · SDAR · Sylhet Divisional Association at RUET.

### সৃজনের সন্ধানে ২০২৬ · Srijoner Shondhane 2026

**3 December 2026 · Onuronon, RUET Cultural Club**

For Onuronon’s music and dance competition, I oversaw technical operations, managed promotion and reels, coordinated the event and finalized the running order of performances. The music competition took place at RUET Innovation Hub and the dance competition at the RUET Cafeteria.

The music program included Rabindra Sangeet, Nazrul songs, folk, band and contemporary Bangla music. Dance covered classical traditions, Rabindra and Nazrul dance, folk, freestyle, hip-hop and breakdance. The club offered tabla and harmonium for classical performances and acoustic guitar and cajón for modern music.

For a future visual case study, ask for an approved reel, the final running order or an event photograph with publication permission. Describe the technical coordination, promotional edits and sequence planning. Attendance, audience growth, sponsorship totals and team size have not been supplied. The original registration form was for the past event.

## 8. Certificates and training

- AI Training and Evaluation: The Basics · Sovrano AI · 10 Dec 2026 · SOV-F4WN4BRS
- AI+ Prompt Engineer Level 1 · AI CERTs
- Machine Learning Using Python · Simplilearn
- LangChain Course for Beginners · Simplilearn
- LLMOps for Beginners · Simplilearn
- Introduction to Large Language Models · Google Cloud via Simplilearn · Course completion
- Digital Accessibility Training · RUET and a2i · Participation
- Craft Effective Prompts for Microsoft 365 Copilot · Microsoft
- Master Git & GitHub · Udemy

Maintain the distinction between participation, course completion and certification. Retain the Sovrano identifier exactly as issued. Add verification URLs only after checking their destination. The Microsoft and Udemy entries come from the earlier portfolio.

## 9. Source notes and review policy

- Use direct owner corrections first. The owner supplied the Onuronon production responsibilities and corrected the spelling of Ovijatrik.
- Use the December 2026 Mashfiq Naushad AI Engineer résumé for the work dates, education, two research titles and the core project measurements.
- Use the implementation and experiment files for technical details. Inspect the linked source revision again when refreshing a case study.
- The portfolio baseline was commit e2ccfea. The refresh uses branch portfolio/ai-engineering-refresh. Confirm the actual remote revision before describing a deployment.
- Keep home address, family information, medical details, compensation, application outcomes, private client examples and account credentials outside the public profile. The downloadable résumé includes direct contact details. Review the PDF separately if publication preferences change.

| Project repository | Reviewed revision | What to revisit |
| --- | --- | --- |
| [MLP1](https://github.com/NuhashMaq/MLP1) | [9b9b636](https://github.com/NuhashMaq/MLP1/commit/9b9b636) | experiments/experiments.csv and app/ui.py |
| [Vivasoft-OMS-Project](https://github.com/NuhashMaq/Vivasoft-OMS-Project) | [1cb42a6](https://github.com/NuhashMaq/Vivasoft-OMS-Project/commit/1cb42a6) | Frontend dashboard and retrieval code |
| [EduPredict](https://github.com/NuhashMaq/EduPredict) | [ea1c898](https://github.com/NuhashMaq/EduPredict/commit/ea1c898) | Training, explanation and rollback tests |
| [SUST_HACKATHON_2K26](https://github.com/NuhashMaq/SUST_HACKATHON_2K26) | [644038d](https://github.com/NuhashMaq/SUST_HACKATHON_2K26/commit/644038d) | Routing rules and public ticket fixtures |
| [GemmaSignApp](https://github.com/NuhashMaq/GemmaSignApp) | [7af9080](https://github.com/NuhashMaq/GemmaSignApp/commit/7af9080) | Landmark data, training and speech gate |
| [Friction_Hackathon_Project](https://github.com/NuhashMaq/Friction_Hackathon_Project) | [3fd8c1a](https://github.com/NuhashMaq/Friction_Hackathon_Project/commit/3fd8c1a) | Purchase analysis endpoint and fallback rules |

## 10. Current project map

The existing application uses Next.js App Router, React, TypeScript, Tailwind CSS, next-themes, locally bundled fonts and the Vercel AI SDK with Groq. Source edits happen under src/. Generated files under .next/ are disposable.

| Path | What to update |
| --- | --- |
| `src/data/profile.ts` | Name, headline, bio, education, public contact links, goals and interests |
| `src/data/experience.ts` | Role dates and professional contributions |
| `src/data/projects.ts` | Project order, stable IDs, scores, methods, test scope, links, image captions and chat aliases |
| `src/data/research.ts` | First-author studies, methods, conference and results |
| `src/data/leadership.ts` | Campus roles, Bangla event name, date and venues |
| `src/data/skills.ts` | Skill groups |
| `src/data/certifications.ts` | Courses, credential types and identifiers |
| `src/data/resume.ts` | PDF path, preview, revision month and page count |
| `src/data/answers.ts` | Keyword matching and direct answers from saved entries |
| `src/app/page.tsx` | Home section order and conversation prompts |
| `src/app/recruiter/page.tsx` | Recruiter overview with six project evidence summaries |
| `src/app/layout.tsx` | Page metadata, icons, fonts, theme provider and analytics |
| `src/app/portfolio.css` | Color variables, typography, navigation, responsive layout, project dialogs and chat |
| `src/components/navigation.tsx` | Navigation, theme, résumé download, game picker and question form |
| `src/components/projects/gallery.tsx` | Project grid, score comparison and native dialogs |
| `src/components/profile-sections.tsx` | Résumé preview, experience, research, campus roles, credentials and contact |
| `src/components/chat/chat.tsx` | Conversation, clickable topic shortcuts and project cards |
| `src/app/api/chat/prompt.ts` | Assistant voice and instructions grounded in shared data |
| `src/app/api/chat/route.ts` | Message bounds, Groq streaming, timeout and fallback |
| `public/projects/` | Real screenshots, archived screens and labeled diagrams |
| `public/ProfilePic1.jpg` | Portrait, 1071 × 1071 pixels |
| `public/logo.png` | Existing monogram |
| `public/landing-memojis.png` | Chat avatar |
| `public/Resume_Mashfiq_Naushad_AI.pdf` | Public PDF, currently two pages |
| `public/Resume_Mashfiq_Naushad_AI.png` | First-page image for the résumé preview |

The home anchors are #work, #experience, #research, #about, #skills, #certifications, #resume and #contact. Preserve /chat?query= for old links and /recruiter for hiring teams. The games have separate API handlers. The current chat sends up to eight recent messages with 700 characters per message. With no provider key, named topics still work through the stored records. Keep secret values in the deployment provider or local environment only.

## 11. Brief for the next design

The next portfolio should make a strong engineering case in a short visit. Its primary readers are an AI engineering hiring manager, a technical interviewer and a potential research collaborator. These are design proposals for a second website.

- Start with the name, AI engineering focus, location and a clear route to the strongest project. Offer résumé and contact in the first navigation. Let visitors ask questions without requiring a conversation.
- Give each featured project a shareable page with an engineering question, individual ownership, architecture, real screenshot, benchmark, limits, source and a useful next experiment. Use /projects/[id] and preserve the IDs in section 4.
- Show ranking as a comparison with exact numbers and denominators. Use a labeled retrieval flow for OMS, a routing example for QueueStorm and a model version history for EduPredict. Add only verified data.
- Keep research easy to scan by baseline, horizon, dataset and result. Show where a simpler baseline won.
- Use the RUET event to show a different kind of technical ownership. Pair the original Bengali title with its English transliteration. Make sure the selected font renders Bangla conjuncts correctly.
- Give recruiters a concise overview with direct links to the full case studies. Avoid an automatic popup or an introduction animation that blocks navigation.
- Keep the current project’s portrait, logo and glasses avatar available. The current palette uses warm white #FAF9F6, ink #191A1F, blue #304EE5 and amber #FFB543. Manrope handles text, italic Newsreader accents the name and Noto Sans Bengali supports Bangla. The second site can explore a new visual direction.
- Use real project media. If a product is primarily an API, show documentation or an architecture diagram and label it. A screenshot from a demonstration setup must say so.
- Check dark mode, keyboard focus, zoom, reduced motion, touch navigation and long titles. Provide text equivalents for charts and labels for icon buttons.

## 12. Updating and testing

- Update the shared records before changing any presentation code. Keep the résumé, this brief and the assistant consistent. This document is a dated snapshot, so revise it when facts change.
- For a new project, assign a unique ID, add distinctive chat aliases and save media in public/projects. Check both the compact and expanded card. Verify every source URL and use an explicit scope statement for metrics.
- For a résumé update, replace the PDF and first-page PNG together, then check page count, date, contact information and download behavior.
- Use Node 24 and pnpm. Install with `pnpm install --frozen-lockfile`. Run `pnpm dev` locally. Before release, run `pnpm lint`, `pnpm typecheck`, `pnpm build`, then `pnpm start`. See SETUP_INSTRUCTIONS.md for configuration.
- Test the home page, overview, chat, theme, menu and résumé at narrow and wide widths. Open every case, inspect its images, close with Escape and confirm focus returns. Reload a chat link twice.
- Ask about FlyRank dates, the ranking test size, the traffic dataset, the event responsibilities and the contact channel. Test without a provider key and separately with a configured provider before a public release.
- Review the branch diff and preview. Merge and publish only after the owner is ready. Avoid automatic production changes during design work.

## 13. Starter request for a future build

> Build a second, modern portfolio for Mashfiq Naushad from this document. Preserve all ten projects, five professional roles, both research studies, education, technical skills, nine training records, three RUET leadership roles and the Onuronon event. Lead with search engineering and LLM evaluation. Make each project easy to verify and every important page usable without AI. Retain Bangla typography, responsive layouts, keyboard access, light and dark themes, résumé download and direct contact. Reuse approved assets from the repository. Keep proposed work separate from completed work. Never invent results, paper links, employers, product usage or credentials. Create the new site separately so this portfolio remains available.
