import { profile } from './profile';

export const ranking = {
  baseline: '0.8170',
  reranked: '0.9905',
  heldOut: 3,
  total: 12,
  pairs: 109,
};

export type Project = {
  id: string;
  name: string;
  field: string;
  repo?: string;
  summary: string;
  method: string;
  evidence: string;
  scope: string;
  stack: string[];
  media: [file: string, description: string][];
  keywords: string[];
};

export const projects: Project[] = [
  {
    id: 'ranking',
    name: 'Two-Stage Search Ranking',
    field: 'Information retrieval',
    repo: 'MLP1',
    summary:
      'Can a learned model put better matches in the first five results? I compared a reranker with a keyword search baseline.',
    method:
      'BM25 retrieves candidates. LightGBM LambdaRank reorders them using lexical and embedding features. I compared four feature sets using BM25, TF-IDF, token overlap and sentence embeddings. FastAPI serves the results to a Streamlit demo.',
    evidence:
      'NDCG@5 rose from ' +
      ranking.baseline +
      ' to ' +
      ranking.reranked +
      ', mean average precision from 0.7931 to 0.9347 and mean reciprocal rank from 0.8333 to 1.0000.',
    scope:
      'I split ' +
      ranking.pairs +
      ' query–document pairs by query. Only ' +
      ranking.heldOut +
      ' of the ' +
      ranking.total +
      ' queries were held out, so this is a small benchmark. A useful next test would include more queries and harder negatives.',
    stack: [
      'Python',
      'LightGBM',
      'BM25',
      'Sentence Transformers',
      'FastAPI',
      'Streamlit',
      'Docker',
    ],
    media: [
      [
        'rank.webp',
        'Streamlit search form with the default query and retrieval depth.',
      ],
    ],
    keywords: ['ranking', 'ranker', 'lambdarank', 'ndcg', 'bm25', 'mlp1'],
  },
  {
    id: 'oms',
    name: 'Office Management System',
    field: 'Enterprise search',
    repo: 'Vivasoft-OMS-Project',
    summary:
      'At Vivasoft, I helped teams find answers across tasks, daily updates and internal wikis while respecting project permissions.',
    method:
      'I used reciprocal rank fusion to combine PostgreSQL full-text results with pgvector matches. The service checks project access before retrieval and cache lookups. Each summary can link back to five source excerpts.',
    evidence:
      'A worker rebuilds stale wikis in batches of up to 20 projects. Document changes and embedding writes share a transaction, so a failed update preserves the previous index.',
    scope:
      'I contributed the search, indexing and deployment work within a larger team project. Access controls and traceable sources were the main design constraints.',
    stack: [
      'Go',
      'PostgreSQL',
      'pgvector',
      'Hugging Face',
      'Docker Compose',
      'Nginx',
    ],
    media: [
      [
        'office.webp',
        'Local OMS dashboard with fictional projects and tasks for demonstration.',
      ],
    ],
    keywords: [
      'office management',
      'oms',
      'wiki',
      'vivasoft project',
      'pgvector',
      'hybrid search',
    ],
  },
  {
    id: 'edu',
    name: 'EduPredict',
    field: 'Education technology',
    repo: 'EduPredict',
    summary:
      'I built a way for educators to inspect academic risk scores and see which inputs have the most influence.',
    method:
      'A logistic regression model uses attendance, assignments, quizzes, exams and GPA. I vary one input at a time and measure the change in the risk score. The backend logs F1 and ROC AUC for each version.',
    evidence:
      'A pytest integration test trains two versions, rolls back to the first and checks the active version through FastAPI.',
    scope:
      'The sensitivity view explains model behavior. It cannot establish what caused a student’s performance or decide what support they need.',
    stack: [
      'Python',
      'scikit-learn',
      'FastAPI',
      'PostgreSQL',
      'Next.js',
      'pytest',
    ],
    media: [['edu.webp', 'EduPredict’s landing page, running locally.']],
    keywords: [
      'edupredict',
      'education project',
      'student risk',
      'academic risk',
    ],
  },
  {
    id: 'queue',
    name: 'QueueStorm',
    field: 'Bilingual support',
    repo: 'SUST_HACKATHON_2K26',
    summary:
      'For the SUST CSE Carnival 2026 hackathon, I built ticket routing for English and Bangla transaction complaints.',
    method:
      'The service matches complaints to transaction records and applies rules for eight case types. Gemini can edit the reply, agent summary and next steps. The routing decision stays with the rules.',
    evidence:
      'With Gemini disabled, the regression test matched seven fields on all ten public sample tickets.',
    scope:
      'The public samples check predictable behavior. Unseen phrasing, missing records and mixed-language complaints need broader testing.',
    stack: ['FastAPI', 'Pydantic', 'Gemini API', 'Python'],
    media: [
      [
        'queue.webp',
        'QueueStorm Investigator API with the ticket analysis request expanded in Swagger UI.',
      ],
    ],
    keywords: ['queuestorm', 'ticket', 'sust', 'triage support', 'complaint'],
  },
  {
    id: 'gesture',
    name: 'GemmaSign',
    field: 'Computer vision',
    repo: 'GemmaSignApp',
    summary:
      'I turned four webcam gestures into spoken phrases and added a cooldown to keep one gesture from repeating.',
    method:
      'MediaPipe extracts hand landmarks. A k-nearest neighbors classifier predicts a gesture. Above 80% confidence, local Gemma 2B and pyttsx3 turn the label into speech. A 50-frame cooldown limits repetitions.',
    evidence:
      'I trained on 220 of 275 labeled frames. Accuracy on 55 held-out frames was 92.7%, compared with 34.5% for a majority-class baseline.',
    scope:
      'This four-gesture prototype has a frame-level test. Generalization to new signers and complete sign language translation remain untested.',
    stack: [
      'OpenCV',
      'MediaPipe',
      'scikit-learn',
      'Gemma 2B',
      'Transformers',
      'pyttsx3',
    ],
    media: [
      [
        'landmarks.svg',
        'Hand landmarks plotted from the first YES sample in the project dataset.',
      ],
    ],
    keywords: ['gemmasign', 'gesture', 'sign language', 'mediapipe'],
  },
  {
    id: 'friction',
    name: 'Friction Shield',
    field: 'Applied language models',
    repo: 'Friction_Hackathon_Project',
    summary:
      'What should a purchase analysis service do when the model times out or returns an unreadable answer?',
    method:
      'A FastAPI endpoint requests a risk level, suggested action and explanation from Claude. Pydantic validates the response. Price and category rules provide a fallback when the model call fails.',
    evidence:
      'The fallback returned the expected risk and action in 12 of 12 simulations across missing credentials, timeouts, HTTP errors and malformed JSON.',
    scope:
      'The simulations test failure handling. They do not measure changes in spending behavior.',
    stack: ['Python', 'Claude API', 'FastAPI', 'SQLAlchemy', 'Pydantic'],
    media: [
      [
        'friction.webp',
        'Friction Shield’s purchase analysis endpoint in the local API documentation.',
      ],
    ],
    keywords: ['friction', 'purchase', 'impulse'],
  },
  {
    id: 'health',
    name: 'Smart Rural Health Assistant',
    field: 'Bilingual NLP',
    summary:
      'A Bangla and English prototype for experimenting with symptom classification and rule-based triage.',
    method:
      'The Streamlit interface sends text to FastAPI. TF-IDF features feed scikit-learn classifiers, followed by severity rules.',
    evidence:
      'The prototype covers more than 20 disease categories. The diagram shows the processing steps.',
    scope:
      'Educational prototype only. Clinical accuracy has not been established. It cannot provide a diagnosis.',
    stack: ['Python', 'FastAPI', 'Streamlit', 'scikit-learn', 'TF-IDF'],
    media: [
      [
        'health-flow.svg',
        'Architecture diagram of the bilingual classification prototype.',
      ],
    ],
    keywords: ['rural', 'health assistant', 'symptom'],
  },
  {
    id: 'portfolio',
    name: 'Conversational Portfolio',
    field: 'Interactive web',
    repo: 'Portfolio_Maashfiiiiq',
    summary:
      'I made my work accessible through both a browsable portfolio and a chat interface.',
    method:
      'The site and the assistant share structured project, research and experience records. The server streams answers from Groq. Topic shortcuts also work without a model connection.',
    evidence:
      'Visitors can inspect the benchmark scope, open screenshots and follow source links without sending a chat message.',
    scope:
      'The assistant speaks from my public profile. The project records and résumé are available for verification.',
    stack: ['Next.js', 'TypeScript', 'React', 'AI SDK', 'Groq'],
    media: [
      [
        'conversation.webp',
        'Portfolio chat showing a search ranking question and the project evidence.',
      ],
    ],
    keywords: ['portfolio', 'digital twin', 'this website'],
  },
  {
    id: 'holo',
    name: 'HoloHype',
    field: 'Commerce interface',
    summary:
      'I designed a concept storefront with a product catalog, item pages and a shopping cart.',
    method:
      'I broke the shopping journey into reusable React components with responsive layouts and animated transitions.',
    evidence:
      'The archived screens follow the journey from browsing a product to reviewing a cart and signing in.',
    scope: 'A frontend concept. No conversion or sales results were measured.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    media: [
      ['holohype-home.png', 'HoloHype catalog'],
      ['holohype-product.png', 'Product view'],
      ['holohype-cart.png', 'Shopping cart'],
      ['holohype-login.png', 'Sign-in screen'],
    ],
    keywords: ['holohype', 'storefront', 'e-commerce'],
  },
  {
    id: 'video',
    name: 'YouTube UI Clone',
    field: 'Frontend study',
    summary:
      'I recreated a responsive video browsing layout to practice organizing dense visual content.',
    method:
      'Reusable React components handle navigation, thumbnail cards and metadata across viewport sizes.',
    evidence:
      'The archived homepage shows the arrangement of thumbnails, channel details and navigation.',
    scope: 'An independent interface exercise with no affiliation to YouTube.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    media: [['yt-clone-home.png', 'Archived video interface study.']],
    keywords: ['youtube', 'video interface'],
  },
];
export const sourceLink = (project: Project) =>
  project.repo ? profile.github + '/' + project.repo : undefined;
