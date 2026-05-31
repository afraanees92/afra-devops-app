require("dotenv").config();

const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Afra CI/CD Pipeline";

app.get("/", (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html>
    <head>
      <title>${APP_NAME}</title>

      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #0f172a;
          color: white;
        }

        .card {
          width: 420px;
          background: #1e293b;
          border-radius: 18px;
          padding: 35px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          text-align: center;
        }

        h1 {
          color: #38bdf8;
          margin-bottom: 15px;
        }

        .status {
          background: #22c55e;
          color: black;
          display: inline-block;
          padding: 8px 18px;
          border-radius: 30px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        p {
          margin: 10px 0;
          color: #cbd5e1;
        }

        .footer {
          margin-top: 25px;
          font-size: 14px;
          color: #94a3b8;
        }
      </style>
    </head>

    <body>

      <div class="card">
        <h1>🚀 ${APP_NAME}</h1>

        <div class="status">
          ACTIVE
        </div>

        <p>Docker Container Running Successfully</p>

        <p>GitHub Actions CI/CD Ready</p>

        <p>Node.js + Express + Docker</p>

        <div class="footer">
          Developed by Afra 💙
        </div>
      </div>

    </body>
  </html>
  `);
});

app.get("/health", (req, res) => {
  res.json({
    status: "Healthy ✅",
    uptime: process.uptime(),
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} running on port ${PORT}`);
});