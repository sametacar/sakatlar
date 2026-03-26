# Süper Lig Injury Tracker

A hands-on n8n integration project exploring how to connect a React frontend with an AI-powered backend workflow. It uses **n8n**, **Google Gemini**, and **Google Sheets** to answer natural language questions about injury data for Galatasaray, Fenerbahçe, and Beşiktaş players.

> **Note:** Injury data is static and manually maintained in Google Sheets. This project focuses on the n8n workflow integration, not live data scraping.

## What it does

Users ask questions in natural language — like *"Who is injured at Beşiktaş?"* — and the app returns an AI-powered answer based on real data stored in Google Sheets.

## Workflow

```
React App → n8n Webhook → Google Sheets → Gemini AI → Response
```

1. User sends a message from the React UI
2. n8n receives it via webhook
3. Google Sheets is read for current injury data
4. Gemini (free tier) processes the question and the data
5. Answer is returned to the UI

![n8n workflow](src/assets/n8n-workflow.webp)

## UI

![App screenshot](src/assets/n8n-ui.webp)

## Data source

Injury data is stored in Google Sheets and updated manually.

![Google Sheets](src/assets/n8n-sheet.webp)

## Stack

- React + TypeScript + Vite
- n8n (self-hosted, local)
- Google Sheets (as database)
- Google Gemini Flash (free tier)

## Run locally

```bash
# Start n8n
npx n8n

# Start the app
npm run dev
```

Create a `.env.local` file:

```
VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook/sakatlar
```

## Import the n8n workflow

1. Open n8n at `http://localhost:5678`
2. New Workflow → **"..."** → **Import**
3. Select `n8n-workflow.json` from the project root
4. Add your Google Sheets and Gemini credentials
