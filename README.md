# EduNex

EduNex is a small Express app that serves the course website and its backend health endpoint from one local server.

## Run on Windows

1. Install [Node.js](https://nodejs.org/) if it is not already installed.
2. Open PowerShell in the project folder and run:

   ```powershell
   cd V:\EduNex\backend
   npm install
   npm run dev
   ```

3. Open [http://localhost:5000](http://localhost:5000) to view the website.
4. Check the backend at [http://localhost:5000/api/health](http://localhost:5000/api/health).

Use `npm start` instead of `npm run dev` to run without the development file watcher. The server uses port `5000` by default; set `PORT` in `backend\.env` to use another port.

Keep `backend\.env` private and do not share or commit its contents.
