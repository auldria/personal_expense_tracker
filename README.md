# SpendWise - Personal Expense Tracker

SpendWise is a modern, responsive single-page web application for tracking personal expenses. It features dynamic filtering, statistical breakdowns, an intuitive UI with dark mode support, and persistent local storage.

## How to Run It

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (comes with Node.js)

### Exact Commands

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend && npm install && cd ..
   ```

3. **Start the full-stack development server:**
   ```bash
   npm run dev
   ```
   This command uses `concurrently` to launch both the **Node.js/Express Backend** (`http://localhost:5000`) and the **Vite React Frontend** (`http://localhost:5173`) simultaneously.

3. **Build for production:**
   ```bash
   npm run build
   ```
   This generates the optimized static assets in the `dist` directory.

4. **Preview production build locally:**
   ```bash
   npm run preview
   ```

## Stack Choices and Tradeoffs

1. **React 19 & Vite 8:**
   - *Choice:* Selected for fast Hot Module Replacement (HMR), excellent developer experience, and out-of-the-box optimization.
   - *Tradeoff:* React is a heavy dependency for a simple expense tracker compared to vanilla JS, but the component-based architecture significantly improved maintainability and scalability for UI-rich features like modals and charts.

2. **Tailwind CSS v4:**
   - *Choice:* Used for rapid UI development and styling without leaving the component files. It enables easy dark mode implementation and responsive design.
   - *Tradeoff:* Tailwind's utility classes can lead to verbose JSX markup. However, extracting common patterns into components mitigated this.

3. **Recharts:**
   - *Choice:* Chosen for the visual pie chart breakdown of expenses due to its declarative, React-native approach.
   - *Tradeoff:* Adds to the bundle size, but custom SVG charting is complex and error-prone for responsive edge cases.

4. **Lucide React:**
   - *Choice:* A clean, customizable SVG icon library.
   - *Tradeoff:* Standard tradeoffs of any icon library (minor bundle impact), but far superior to relying on external font icons or managing manual SVGs.

5. **Node.js, Express, & SQLite (Backend):**
   - *Choice:* Upgraded from LocalStorage to a full REST API backend backed by an SQLite relational database.
   - *Tradeoff:* Requires a background server to run, but guarantees data persistence across sessions safely, enables future multi-device syncing, and represents a real production architecture without the overhead of installing separate database engines like Postgres.

## What Was Done vs. Skipped

### Done
- **Fully Componentized Architecture:** UI logic is cleanly split into `StatsPanel`, `ExpenseList`, `FilterPanel`, etc.
- **Centralized Constants:** All UI strings, validation boundaries, categories, and currency options are decoupled into `constants.js` to eliminate hardcoded values and prepare the app for potential internationalization (i18n).
- **Comprehensive Validation:** Handling for maximum amount limits, float precision, date ranges (2000 to 2100), and empty states.
- **Full-Stack Architecture:** Upgraded to a dedicated Node.js + Express backend running concurrently with the React Vite frontend.
- **SQLite Database:** Data is robustly persisted in a local `expenses.db` SQLite file via REST API operations.

### Skipped
- **Authentication:** Skipped to maintain a lightweight, standalone client application without login friction.
- **TypeScript:** The project was built using standard JavaScript to keep setup friction low, though adding TypeScript would improve type safety for expense objects in the future.
- **Pagination:** Skipped for now. Since data is stored in `localStorage` (which has a 5MB limit), the expected volume of entries will remain reasonably small enough for client-side sorting and filtering without server-side pagination.

## Known Route/Edge Cases Handled
- **Illogical Date Ranges in Filter:** If a user selects a "From Date" that occurs *after* the "To Date", the app shows an explicit warning and yields zero results instead of crashing or showing invalid data.
- **Extreme Amount Entries:** Inputs are capped at `100,000,000` to prevent chart rendering issues and integer overflow problems. Float precision is auto-rounded to two decimal places upon save.
- **Empty States:** A premium call-to-action is rendered when zero expenses exist in total. A different placeholder layout is shown when filters yield zero results.
- **Long Text Overflow:** Extra-long notes are gracefully truncated with a "Show More/Less" toggle to prevent breaking the table layouts on mobile devices.
