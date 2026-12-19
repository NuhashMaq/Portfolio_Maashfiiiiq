# Mashfiq Naushad · AI Engineer

[Portfolio](https://maashfiiiiq.vercel.app) · [GitHub](https://github.com/NuhashMaq) · [LinkedIn](https://www.linkedin.com/in/mashfiqnaushad/) · [Email](mailto:mashfiq.cse.ruet@gmail.com)

I build search systems and test how well AI answers real questions. This portfolio pairs an interactive assistant with a project gallery, a recruiter overview, research and work history.

![Search ranking results and project gallery](assets/projects.webp)

## Explore the site

- `/` presents selected work and all ten case studies, plus roles, forecasting research, RUET leadership, skills, training, a résumé preview and contact links.
- `/recruiter` puts the six engineering projects and their evidence first.
- `/chat?query=Research` starts a conversation. Without a provider key, the site answers recognized questions from the same records used on the page.
- Each case study shows a method, evidence, limitations and an image. Source links are included when a repository is available. Click an image to view its full size.

## Selected projects

| Project | Engineering question |
| --- | --- |
| [Two-Stage Search Ranking](https://github.com/NuhashMaq/MLP1) | How much does reranking improve the first five results on three held-out queries? |
| [Office Management System](https://github.com/NuhashMaq/Vivasoft-OMS-Project) | How can a team search internal knowledge and keep project access checks intact? |
| [EduPredict](https://github.com/NuhashMaq/EduPredict) | Can an educator inspect score sensitivity and roll back a model version? |
| [QueueStorm](https://github.com/NuhashMaq/SUST_HACKATHON_2K26) | Can routing work in English and Bangla with the language model disabled? |
| [GemmaSign](https://github.com/NuhashMaq/GemmaSignApp) | How can four recognized hand gestures become speech without repeated announcements? |
| [Friction Shield](https://github.com/NuhashMaq/Friction_Hackathon_Project) | What should happen when purchase analysis returns an invalid model response? |

Additional work covers a bilingual health prototype, the conversational portfolio, HoloHype and a video interface study.

## Update content

| Change | File |
| --- | --- |
| Identity, availability, education, email and social links | [profile.ts](src/data/profile.ts) |
| Employers, dates and responsibilities | [experience.ts](src/data/experience.ts) |
| Projects, screenshots, links, benchmark and ordering | [projects.ts](src/data/projects.ts) and [media](public/projects/) |
| Forecasting studies | [research.ts](src/data/research.ts) |
| Onuronon, Ovijatrik, SDAR and the December event | [leadership.ts](src/data/leadership.ts) |
| Skills and training | [skills.ts](src/data/skills.ts) and [certifications.ts](src/data/certifications.ts) |
| PDF revision and first-page preview | [resume.ts](src/data/resume.ts) and both matching files in public/ |
| Model instructions and no-key responses | [prompt.ts](src/app/api/chat/prompt.ts) and [answers.ts](src/data/answers.ts) |
| Colors, spacing, typography and mobile breakpoints | [portfolio.css](src/app/portfolio.css) |

Read [MEMORY.md](MEMORY.md) for the reusable biography, project evidence, screenshot provenance and next-site brief. Update that dated snapshot after material changes.

## Local development

Use Node.js 24 and pnpm. The site runs without provider credentials.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost](http://localhost:3000). See [setup and verification](SETUP_INSTRUCTIONS.md) and the [source map](folder_structure.txt).

## License

[Mashfiq Naushad Personal Portfolio License v1.0](LICENSE). Identity, photographs and résumé belong to Mashfiq Naushad.
