# Student Profile App — MERN 15 | M-21

A responsive Student Profile App built with **React.js**, **Vite**, JavaScript, and CSS.

## Features

- Reusable Header, StudentProfile, StudentInfo, and Footer components
- Student data passed into StudentProfile through props
- Show/Hide Details button powered by React `useState`
- Say Hello button with React click event handling
- Skills rendered from an array using `map()`
- Conditional active/inactive student message
- Controlled page flow for a form using `event.preventDefault()`; submitted values are logged to the browser console
- Responsive layout for desktop and mobile screens

## Getting Started

### Requirements
- Node.js (LTS recommended)
- npm

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

### Create production build

```bash
npm run build
npm run preview
```

## Project Structure

```
student-profile-app/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    └── components/
        ├── Footer.jsx
        ├── Header.jsx
        ├── StudentInfo.jsx
        └── StudentProfile.jsx
```

## Customize Student Details

Update the `student` object in `src/App.jsx` with your actual student ID, department, email, and profile image URL before submission.

## Assignment
MERN 15 — Module 21: React.js Fundamentals.
