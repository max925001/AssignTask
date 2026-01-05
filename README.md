# Task Management Dashboard

A clean, responsive, and fully featured **Task Management Dashboard** built with modern React best practices. This project demonstrates proficiency in React fundamentals, Redux Toolkit state management, clean architecture, Tailwind CSS styling, and mobile-first responsive design.

**Live Demo**: [https://your-deployed-link.vercel.app](https://your-deployed-link.vercel.app)

## Features

- **Task CRUD Operations**
  - Add new tasks with title validation
  - **Inline editing** – edit task title directly in place (no jumping to top form)
  - Delete tasks instantly
  - Toggle status between **Pending** ↔ **Completed**

- **Advanced Task Viewing**
  - Filter tasks: **All**, **Completed**, **Pending**
  - Real-time search by title (debounced, works with filters)
  - Dynamic serial numbering based on current filtered list

- **UI/UX Enhancements**
  - Light / Dark theme toggle with instant switching
  - Long text handling – titles wrap gracefully, no overflow
  - Fully responsive – works perfectly on mobile, tablet, and desktop
  - Header with app title and theme toggle
  - Footer with copyright

- **Data Persistence**
  - Tasks saved automatically in `localStorage`
  - Data persists across page refreshes

- **Bonus: Comprehensive Testing**
  - Unit and integration tests using **Jest** + **React Testing Library**
  - Tests cover components, Redux slices, selectors, and user interactions

## Tech Stack

- **React.js** (Vite for fast development)
- **Redux Toolkit** – State management with slices and async thunks
- **Tailwind CSS** – Utility-first styling with custom CSS variables for theming
- **uuid** – Unique task IDs
- **localStorage** – Mock database/persistence
- **Jest + React Testing Library** – Testing

## Project Structure



src/
├── components/         # Reusable UI components
│   ├── common/         # Button, etc.
│   ├── TaskItem/       # Inline editable task row
│   ├── TaskForm/       # Add task form
│   ├── TaskList/       # Task list with filtering
│   ├── Filters/        # Status filter dropdown
│   ├── SearchInput/    # Search bar with debounce
│   ├── Header/         # App header with theme toggle
│   └── Footer/         # Simple footer
├── features/           # Redux Toolkit slices
│   ├── tasks/          # tasksSlice, selectors
│   ├── filters/        # Filter & search state
│   └── theme/          # Theme mode
├── pages/              # Main Dashboard page
├── store/              # Redux store configuration
├── utils/              # localStorage helpers
├── App.jsx             # Root with theme handling
└── main.jsx            # Entry point




## Setup and Run Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### 1. Clone the repository
```bash
git clone https://github.com/max925001/AssignTask.git
cd AssignTask
```
### 2. Install dependencies
```bash
npm install
```
### 3. Start the development server
```bash
npm run dev
```

### 4. Run tests
```bash
npm test
```










