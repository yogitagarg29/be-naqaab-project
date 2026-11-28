# BE-NAQAAB (बे-नक़ाब)
### No More Masks. No More Misinformation.

BE-NAQAAB is an AI-powered fact-checking platform developed to help people verify suspicious news, viral social media posts, WhatsApp forwards and other online claims.

With so much information circulating online, it is not always easy to identify what is true, false or presented without proper context. This project aims to make that process simpler by combining AI-based claim analysis with information retrieved from web sources.

The platform analyses a submitted claim, searches for relevant evidence and generates a verdict with an explanation and source references.

## About the Project

The main idea behind BE-NAQAAB is to make fact-checking easier without requiring users to manually search through multiple websites.

Instead of relying only on the AI model's existing knowledge, the system retrieves relevant information from the web and uses it as context for verification.

It is designed to provide understandable results while keeping the supporting evidence visible to users.

## Features

- **Claim Verification:** Submit a suspicious statement, news headline or viral claim for investigation.
- **AI-Based Analysis:** Breaks complex claims into smaller, verifiable statements.
- **Live Web Search:** Retrieves relevant information using the Tavily Search API.
- **Evidence Evaluation:** Uses Groq AI to analyse and compare retrieved information.
- **Four Verification Results:** TRUE, FALSE, MISLEADING and UNVERIFIED.
- **Source References:** Displays the sources used during an investigation.
- **Subclaim Analysis:** Evaluates different parts of a claim separately.
- **Investigation History:** Saves previous investigations for later reference.
- **Dashboard:** Shows investigation statistics and recent activity.
- **English and Hindi:** Supports both interface languages.
- **Light and Dark Themes:** Provides two interface modes.

## How It Works

BE-NAQAAB follows a web-search-based Retrieval-Augmented Generation (RAG) approach.

The investigation process works in the following order:

1. The user submits a claim through the interface.
2. Groq AI analyses the claim and identifies its verifiable parts.
3. Search queries are generated based on the claim.
4. Tavily retrieves relevant information from web sources.
5. The retrieved information is sent to Groq AI for evaluation.
6. The system compares supporting and contradicting evidence.
7. A final verdict and explanation are displayed with the available source references.

### System Workflow

```text
       User submits a claim
                |
                v
       React + TypeScript
                |
                v
          Vercel Backend
                |
                v
       Groq AI - Claim Analysis
                |
                v
        Tavily Web Search
                |
                v
      Retrieve Relevant Evidence
                |
                v
      Groq AI - Evidence Evaluation
                |
                v
         Final Verdict
                |
        +-------+-------+
        |       |       |
       TRUE   FALSE  MISLEADING
                |
           UNVERIFIED
                |
                v
       Explanation and Sources
```

## Understanding the Verdicts

| Verdict | Meaning |
|---|---|
| TRUE | The material statements are supported by reliable evidence. |
| FALSE | Reliable evidence directly disproves the central claim. |
| MISLEADING | The claim contains some truth but also includes material distortion or incorrect information. |
| UNVERIFIED | Available evidence is not sufficient to establish whether the claim is true or false. |

The system also considers individual subclaims so that missing evidence is not automatically treated as proof that something is false.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| TypeScript | Application logic and type safety |
| Vite | Frontend development and build |
| Groq API | AI-based claim analysis and verification |
| GPT-OSS-20B | Language model used through Groq |
| Tavily API | Retrieving relevant web information |
| Vercel | Hosting and serverless backend |
| CSS | Interface styling |
| Local Storage | Saving local profile and investigation data |

## Project Structure

```text
BE-NAQAAB/
│
├── api/
│   ├── verify.ts
│   └── search.ts
│
├── src/
│   ├── Dashboard.tsx
│   ├── Studio.tsx
│   ├── SimpleResult.tsx
│   ├── Profile.tsx
│   ├── ReportsHistory.tsx
│   ├── EvidenceCenter.tsx
│   ├── InvestigationNetwork.tsx
│   ├── data.ts
│   ├── gemini.ts
│   ├── userProfile.ts
│   ├── i18n.ts
│   └── style.css
│
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git
- Groq API key
- Tavily API key

### 1. Clone the Repository

```bash
git clone https://github.com/yogitagarg29/be-naqaab-project.git
cd be-naqaab-project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory and add:

```env
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
```

Keep these keys private. Do not upload `.env.local` to GitHub.

### 4. Start the Development Server

```bash
npx vercel dev --listen 3001
```

Open the local URL:

```text
http://localhost:3001
```

The Vercel development server runs the frontend along with the backend API routes.

### 5. Create a Production Build

```bash
npm run build
```

## API Endpoints

| Endpoint | Description |
|---|---|
| `/api/verify` | Handles claim analysis and evidence evaluation through Groq. |
| `/api/search` | Retrieves web search results through Tavily. |

Both APIs use server-side environment variables to access their respective services.

## Deployment

The project is deployed using Vercel.

For deployment:

1. Connect the GitHub repository to Vercel.
2. Add `GROQ_API_KEY` and `TAVILY_API_KEY` under Environment Variables.
3. Deploy the application.
4. Test the claim investigation workflow after deployment.

## Limitations

- The quality of verification depends on the relevance and reliability of available search results.
- Newly emerging claims may not have enough information available online.
- Conflicting sources can make a claim difficult to classify.
- AI-generated results should be checked against the original sources, especially for important decisions.

## Future Improvements

Some features that can be explored in future versions include:

- Image and video misinformation detection.
- OCR support for screenshots and documents.
- More regional language support.
- Integration with additional fact-checking databases.
- Improved detection of manipulated media.
- More advanced source credibility analysis.

## Project Team

**Developed by:**

- Yogita Garg
- Neha Goyal

**Institution:** JECRC University, Jaipur  
**Department:** Computer Science and Engineering

---

*BE-NAQAAB is an academic project developed to explore how AI and web-based information retrieval can help users investigate online claims and misinformation.*

**No More Masks. No More Misinformation.**
