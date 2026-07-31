# AI Resume Analyzer

A browser-based resume analysis tool built with React and Vite. Upload a text-based PDF, choose the role you are targeting, and get an ATS-style score, keyword coverage, resume health metrics, improvement suggestions, and a cover-letter starter.

## Features

- Drag-and-drop PDF upload with file type and 5 MB size validation
- PDF text extraction with page count and file metadata
- Role-aware ATS scoring and keyword matching
- Resume metrics for word count, detected sections, quantified results, and matched keywords
- Improvement suggestions and a cover-letter starter
- Copy-to-clipboard and downloadable plain-text analysis report actions
- Animated loading, upload, error, and dashboard states
- Responsive dark interface built with Tailwind CSS and Framer Motion

## Requirements

- Node.js 18 or newer
- npm 9 or newer

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

Create and preview a production build:

```bash
npm run build
npm run preview
```

## How To Use

1. Enter the job title you are targeting, such as `Frontend Developer` or `Product Designer`.
2. Drop a text-based PDF into the upload area or select one from your device.
3. Review the ATS score, role-specific keyword matches, and resume metrics.
4. Use the suggestions to improve the resume.
5. Copy the cover-letter starter or download the analysis report.

Scanned or image-only PDFs are rejected because they do not contain extractable text. Run the document through OCR first if needed.

## Project Structure

```text
src/
├── components/       Shared navigation, loading, error, and score UI
├── Dashboard/        Analysis results and report actions
├── Upload/           PDF dropzone and uploaded-file workflow
├── services/         PDF extraction, scoring, keyword, and insight logic
├── utils/             Constants, keywords, colors, and helper functions
├── data/              Resume skill data
├── App.jsx            Application shell
├── routes.jsx         Browser route configuration
└── main.jsx           React entry point
```

## Analysis Model

Analysis currently runs locally in the browser. `src/services/atsCalculator.js` calculates the ATS-style score from detected keywords and resume signals, while `src/services/gemini.js` provides deterministic insight text.

No API key is required. If Gemini integration is added later, requests should go through a backend or serverless function so credentials are not exposed in the client bundle.

## Technology

- React 19
- Vite
- Tailwind CSS 4
- Framer Motion
- React Dropzone
- PDF.js
- React Router
- React Hot Toast

## Notes

PDF.js is included in the client bundle, so the production build may report a large-chunk warning. This does not prevent the build from succeeding. Code splitting or a worker-specific loading strategy can reduce the initial bundle size in a future optimization pass.
