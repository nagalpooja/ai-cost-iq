# AI CostIQ

AI CostIQ is an AI spend auditing tool built for startups and teams using multiple AI products such as ChatGPT, Claude, Cursor, GitHub Copilot, Gemini, and API-based models. The goal is to help users understand whether they are overspending and identify opportunities to reduce costs through better plan selection and alternative recommendations.

The project was built as part of the Credex Web Development Internship Round 1 assignment. The idea behind the product is to provide users with a simple way to audit their AI spending while also creating a useful lead-generation tool.

## Features

* AI spend input and audit flow
* Personalized recommendations
* Monthly and yearly savings estimates
* AI-generated summary
* Currency switching ($ / ₹)
* PDF report export
* Shareable report experience
* Animated landing page with interactive UI
* Lead capture flow

## Tech Stack

Frontend:

* Next.js
* React
* TypeScript
* Tailwind CSS
* Framer Motion

Backend / Services:

* Supabase
* Resend
* Anthropic / OpenAI APIs

## Running locally

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project:

```bash
cd ai-cost-iq
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Project Structure

```txt
app/
components/
lib/
data/
tests/
public/
```

## Decisions

1. Next.js was used because it supports routing, server actions, API routes, and deployment workflows in a single framework.

2. TypeScript was preferred to avoid runtime bugs and maintain better type safety across audit logic and API integrations.

3. The audit engine uses deterministic rules instead of relying entirely on AI. Recommendations involving savings calculations should be explainable and predictable.

4. Email capture happens after users receive value from the tool. This keeps friction low and follows the assignment requirements.

5. A futuristic animated interface was chosen to make the experience more memorable and increase the likelihood of users sharing results.

## Deployment

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

URL: 
