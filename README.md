# AI Movie Insight Builder

A full-stack AI-powered web application that allows users to enter an IMDb movie ID and retrieve detailed movie insights along with AI-based audience sentiment analysis.

---

## ✨ Features

- Fetch movie title and poster
- Display cast list
- Show release year and IMDb rating
- Display plot summary
- Retrieve audience reviews from TMDB
- Generate AI-based sentiment summary
- Classify overall sentiment (positive / mixed / negative)
- Responsive design (desktop + mobile)
- Basic IMDb ID validation
- Live deployment via Vercel

---

## 🛠 Tech Stack

- Frontend: Next.js (App Router)
- Styling: Tailwind CSS
- Backend: Next.js API Routes
- Movie Metadata: OMDb API
- Reviews Source: TMDB API
- Sentiment Analysis: Hugging Face Inference API

---

## 🧠 Sentiment Analysis Approach

1. Fetch up to 5 audience reviews from TMDB.
2. Combine review text (trimmed to avoid large payloads).
3. Send text to Hugging Face sentiment model:
   `distilbert-base-uncased-finetuned-sst-2-english`
4. Extract POSITIVE and NEGATIVE confidence scores.
5. Classify:
   - Positive → if positive score > 0.7
   - Negative → if negative score > 0.7
   - Mixed → otherwise

---

## 🚀 Local Setup Instructions

1. Clone repository:

   git clone <repository-url>

2. Install dependencies:

   npm install

3. Create a `.env.local` file in the root directory:

   OMDB_API_KEY=your_key  
   TMDB_API_KEY=your_key  
   HUGGINGFACE_API_KEY=your_token  

4. Run locally:

   npm run dev

---

## 🌐 Live Demo

Deployed using Vercel.