# Project Submission Portal

This is a full-stack application with a React frontend and an Express/PostgreSQL backend.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   - Copy `.env.example` to `.env`.
   - The `.env` file is already pre-configured with the development database URL.
   - You can update `DATABASE_URL` in `.env` if you want to use a different database.

3. **Running in VS Code**:
   - Open the project folder in VS Code.
   - Go to the **Run and Debug** tab (Ctrl+Shift+D).
   - Select **Debug Full-Stack App** from the dropdown.
   - Press **F5** to start the application.
   - The app will be available at `http://localhost:3000`.

4. **Manual Execution**:
   ```bash
   npm run dev
   ```

## Tech Stack
- **Frontend**: React, Tailwind CSS, Lucide Icons, Framer Motion
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL (Neon)
