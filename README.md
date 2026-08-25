<div align="center">
  <h1>📊 Interactive Financial & Content Blocks Platform</h1>
  <p><i>A modern, interactive platform featuring a block-based editor system for content creation alongside sophisticated financial calculators.</i></p>
  
  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
  ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
  ![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
</div>

<br/>

## 🚀 Overview
This project provides a robust, interactive editing experience integrating rich text and specialized content blocks (such as SIP Calculators, Quizzes, and Progress indicators) directly into the workflow. It is built using **React, Vite, TypeScript, Tailwind CSS, Tiptap, and Zustand**.

---

## ✨ Features
- **Block-Based Editor**: Integrated rich text and content blocks using Tiptap, supporting interactive elements like Image Blocks and Multiple Choice Question (MCQ) Quizzes.
- **Financial Calculators**: Built-in financial tools including SIP (Systematic Investment Plan) calculators, complete with CSV export functionality.
- **Drag and Drop Interface**: Intuitive ordering and block management powered by @dnd-kit.
- **Data Visualization**: Beautiful, responsive charts rendering financial data using Recharts.
- **Smooth Animations**: Fluid UI transitions and micro-animations with Framer Motion.
- **Modern State Management**: Fast and scalable global state handling using Zustand.
- **Beautiful UI & Styling**: Styled with Tailwind CSS v4 for a fully responsive, aesthetic, and premium look.

---

## 🛠️ Tech Stack
- **Framework**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **Editor**: Tiptap
- **State Management**: Zustand
- **Animations & Charts**: Framer Motion, Recharts
- **Testing**: Vitest, React Testing Library

---

## 📂 Project Structure
```text
p4/
│
├── src/
│   ├── blocks/                 # Core components for the block editor (ImageBlock, QuizMCQBlock, SIPCalculatorBlock, etc.)
│   ├── components/             # Reusable UI components (Sidebar, Buttons, etc.)
│   └── services/               # Logic and tests for financial calculators and I/O (SIP, import/export)
├── public/                     # Static assets
├── package.json
├── vite.config.ts
└── README.md
```

---

## 📦 Installation & Usage

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   ```

2. **Move into the project directory**
   ```bash
   cd p4
   ```

3. **Install the required dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   *Open `http://localhost:5173` to view the application in your browser.*

---

## 📈 Core Components

### 1️⃣ Tiptap Block Editor
- A seamless typing and block-insertion experience with floating menus and slash commands.

### 2️⃣ SIP Calculator Block
- Users can calculate their Systematic Investment Plan returns over time. Features dynamic charts mapping invested amount vs. total returns.

### 3️⃣ Quiz MCQ Block
- Interactive quiz components allowing for educational modules directly inside the document.

### 4️⃣ Progress Block
- Visual indicators to track progress within articles, courses, or financial goals.

---

## 📌 Future Improvements
- [ ] Implement backend persistence (Database integration).
- [ ] Add more specialized financial calculators (Lumpsum, EMI, etc.).
- [ ] Create an Interactive Dashboard for analytics.
- [ ] Enhance export capabilities to PDF and other formats.

---

## ⭐ Support
If you found this project useful, consider giving it a ⭐ on GitHub. **Happy Coding! 🚀**
