<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# AI Fraud Detector

Advance level project for fraud detection / suspicious-text analysis.

## Summary
This repository contains a React + TypeScript front-end that analyzes text using an AI model. The app was built to run in AI Studio / Vite, and uses the Gemini API integration pattern for inference. The files in this repo include the UI, a simple analysis service, and configuration for local development.

## Quick start (development)

Prerequisites:
- Node.js 18+
- npm

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set environment values:
   - For a simple local run using the mocked analyzer no API key is required.
   - If you wire up a real backend or API key, add it to your environment or backend configuration (do not commit keys).

3. Run the app locally:
   ```bash
   npm run dev
   ```

4. Build and preview:
   ```bash
   npm run build
   npm run preview
   ```

## Local mock inference (built-in)
The repository includes a small mock service that returns sample analysis results so you can get a feel for the UI without requiring a backend or API key. This is suitable for development and demo purposes only.

## Scripts (high level)
- npm run dev — run Vite dev server
- npm run build — production build
- npm run preview — preview the production build
- npm run lint — run ESLint and auto-fix
- npm run typecheck — run TypeScript type checks
- npm test — run unit tests

## API / Example inference
The UI calls a local analysis function. Example result shape:

```json
{
  "fraudScore": 0.92,
  "riskLevel": "High",
  "explanation": "Suspicious keywords and high-risk IP patterns",
  "keyRedFlags": ["amount", "ip_risk_score"],
  "recommendations": ["Block transaction", "Require 2FA"]
}
```

## Contributing
- Open an issue with a clear description or a reproducer.
- Use the lint and typecheck scripts before opening PRs.

## License
Add a LICENSE file to choose usage terms (MIT recommended).
