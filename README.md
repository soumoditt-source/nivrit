# Nivrit — Income Stability Demo

This repository contains a demo fullstack implementation for the GitLab Startup Accelerator challenge.

## Contents
- frontend/ — React + Tailwind demo UI
- backend/ — Node.js mock API
- aws_lambda/ — AWS Lambda scorer handler
- .gitlab-ci.yml — CI pipeline example

## Quick start (local)
1. Run backend:


cd backend
npm install
npm start

2. Run frontend:


cd frontend
npm install
npm run dev

3. Frontend expects API at http://localhost:3000 by default.

## Deploy notes
- Use GitLab CI (provided `.gitlab-ci.yml`) and set CI variables for AWS credentials.
- For production: replace mocks with real services (Razorpay/UPI, Account Aggregator flows, Firebase Auth).

## License
MIT — Soumoditya Das
