🥗 BiteWise

AI-powered food decision assistant.

BiteWise helps users make quick, calm decisions about food products without overthinking ingredients or labels. It does not try to score food as good or bad. Instead, it focuses on context, frequency, and practical trade-offs.

## What This Project Does

BiteWise supports three core user flows:

Compare two products
Decide between similar food items by looking at the ingredient differences that actually matter.

Analyze a single product
Understand whether a product is worth worrying about, and in what situations.

Explain an ingredient
Get a clear, non-alarmist explanation of a specific ingredient.

It also supports follow-up questions such as:

“Why?”

“What if I eat this daily?”

“What’s the safer default?”

All responses are intentionally short, scannable, and practical.

## Design Goals

- No nutrition scores
- No fear-based language
- No medical claims
- No shaming

The project assumes most food decisions are contextual, not binary. The goal is clarity, not perfection.

## How It Works

The app has two parts:

Frontend
A static HTML/CSS/JavaScript interface where the user enters product or ingredient information.

Backend
An Express API that takes a structured intent, turns it into a prompt, sends it to Groq, and returns the model response.

Request flow:

User input in frontend
→ `frontend/script.js` builds a payload with an `intent` and `data`
→ frontend sends `POST /pipeline`
→ `backend/server.js` converts the intent into a user message
→ `backend/prompt.js` provides the system rules for tone and format
→ Groq runs `llama-3.3-70b-versatile`
→ backend returns `{ explanation }`
→ frontend renders the answer and enables follow-up prompts

The important idea is that the frontend does not talk to the model directly. It only sends structured request data to the backend.

## Project Structure

frontend/
        index.html
        style.css
        script.js

backend/
        server.js
        prompt.js
        package.json

## Local Setup

Backend

```bash
cd backend
npm install
GROQ_API_KEY=your_key_here npm start
```

The backend runs on port `3000` by default and exposes one endpoint:

`POST /pipeline`

It accepts intents such as:

- `COMPARE_PRODUCTS`
- `SINGLE_PRODUCT_RISK`
- `INGREDIENT_EXPLAIN`
- `FOLLOWUP_WHY`
- `FOLLOWUP_DAILY`
- `FOLLOWUP_SAFE`

Frontend

```bash
cd frontend
npx serve .
```

If you want to run everything locally, update `API_URL` in `frontend/script.js` to point to your local backend, for example `http://localhost:3000/pipeline`.

## Environment Variable

The backend expects:

- `GROQ_API_KEY` for Groq model access

## Deployment

- Frontend: static hosting such as Vercel
- Backend: Node.js service such as Render

The frontend communicates with the backend through one configurable API URL.

## Resume Summary

This project is an AI assistant for food decision support. I built a static frontend and an Express backend that routes structured user intents into a prompt pipeline, calls a hosted LLM, and returns short practical guidance for product comparison, ingredient explanations, and follow-up questions.

## Future Improvements

- User-controlled verbosity: short vs detailed
- Ingredient frequency personalization
- Product history or memory
- Model fallback and routing