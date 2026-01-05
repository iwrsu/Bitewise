🥗 BiteWise

AI-powered food decision assistant

BiteWise helps users make quick, calm decisions about food products without overthinking ingredients or labels.
Instead of scoring or judging food, it focuses on context, frequency, and practical trade-offs.

✨ What BiteWise Does

BiteWise supports three core interactions:

Compare two products
Decide between similar food items based on ingredient differences that actually matter.

Analyze a single product
Understand whether a product is worth worrying about, and in what situations.

Explain an ingredient
Get a clear, non-alarmist explanation of a specific ingredient.

The system also supports follow-up questions like:

“Why?”

“What if I eat this daily?”

“What’s the safer default?”

All responses are designed to be short, scannable, and practical.

🧠 Design Philosophy

No nutrition scores

No fear-based language

No medical claims

No shaming

BiteWise assumes most food decisions are contextual, not binary.
The goal is clarity, not perfection.

🏗️ Architecture
Frontend (Vercel)
        ↓
Backend API (Render)
        ↓
LLM Inference (llama-3.3-70b)

Frontend: Static web app (HTML/CSS/JS)

Backend: Node.js + Express API

Inference: Hosted LLM (llama-3.3-70b)

Deployment: Vercel (frontend) + Render (backend)

All communication is HTTPS end-to-end.

📁 Repository Structure
bitewise/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── server.js
│   ├── prompt.js
│   └── package.json
│
└── README.md

🚀 Running the Project
Backend
cd backend
npm install
npm start


The backend exposes a single endpoint:

POST /pipeline


This endpoint accepts structured intents such as:

COMPARE_PRODUCTS

SINGLE_PRODUCT_RISK

INGREDIENT_EXPLAIN

Follow-ups (FOLLOWUP_WHY, etc.)

Note: The backend expects a valid inference provider key to be available as an environment variable in the deployment environment.

Frontend

The frontend is a static app.

cd frontend
npx serve .

Or deploy directly using a static hosting provider.

🌐 Deployment

Frontend: Deployed as a static site (Vercel)

Backend: Deployed as a Node.js web service (Render)

The frontend communicates with the backend via a single configurable API URL.

🎯 Hackathon Notes

The project prioritizes UX and decision clarity over raw model complexity.

The AI pipeline is intentionally model-agnostic.

The focus is on reasoning design, not dataset curation or fine-tuning.

📌 Future Improvements

User-controlled verbosity (short vs detailed)

Ingredient frequency personalization

Product history / memory

Model fallback and routing