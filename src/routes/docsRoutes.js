const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Zorvyn Finance API Docs</title>
    <style>
      :root {
        --bg: #f5f7fb;
        --card: #ffffff;
        --text: #1f2937;
        --muted: #6b7280;
        --border: #dbe3ee;
        --accent: #0f766e;
        --accent-soft: #e6fffb;
        --code-bg: #0f172a;
        --code-text: #e2e8f0;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        background: linear-gradient(180deg, #eff6ff 0%, var(--bg) 100%);
        color: var(--text);
      }

      .container {
        max-width: 1100px;
        margin: 0 auto;
        padding: 32px 20px 60px;
      }

      .hero,
      .card {
        background: var(--card);
        border: 1px solid var(--border);
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
      }

      .hero {
        padding: 28px;
        margin-bottom: 24px;
      }

      .hero h1,
      .card h2,
      .card h3 {
        margin-top: 0;
      }

      .hero p,
      .card p,
      .card li {
        line-height: 1.6;
      }

      .pill {
        display: inline-block;
        background: var(--accent-soft);
        color: var(--accent);
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 14px;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 20px;
      }

      .card {
        padding: 24px;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 12px;
      }

      th,
      td {
        text-align: left;
        padding: 12px;
        border-bottom: 1px solid var(--border);
        vertical-align: top;
      }

      th {
        background: #f8fafc;
      }

      code,
      pre {
        font-family: Consolas, Monaco, monospace;
      }

      pre {
        background: var(--code-bg);
        color: var(--code-text);
        padding: 14px;
        border-radius: 14px;
        overflow-x: auto;
        white-space: pre-wrap;
        word-break: break-word;
      }

      .method {
        display: inline-block;
        min-width: 64px;
        text-align: center;
        padding: 4px 10px;
        border-radius: 999px;
        color: #fff;
        font-weight: 700;
        font-size: 12px;
      }

      .get {
        background: #2563eb;
      }

      .post {
        background: #16a34a;
      }

      .patch {
        background: #d97706;
      }

      .delete {
        background: #dc2626;
      }

      .muted {
        color: var(--muted);
      }

      ul {
        padding-left: 18px;
      }

      .section {
        margin-top: 24px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <section class="hero">
        <div class="pill">Live API Documentation</div>
        <h1>Zorvyn Finance Backend API</h1>
        <p>
          This backend is built using Node.js, Express.js, and MongoDB. It supports
          user management, finance record CRUD operations, dashboard insights, and
          role based access control for <strong>admin</strong>, <strong>analyst</strong>,
          and <strong>viewer</strong>.
        </p>
        <p><strong>Base URL:</strong> <code>${req.protocol}://${req.get("host")}</code></p>
      </section>

      <div class="grid">
        <section class="card">
          <h2>Authentication</h2>
          <p>
            This project uses a simple demo style authentication system using the
            <code>x-user-id</code> request header.
          </p>
          <ol>
            <li>Create the first admin using <code>POST /api/users/bootstrap-admin</code>.</li>
            <li>Copy the returned user <code>_id</code>.</li>
            <li>Use that id in the <code>x-user-id</code> header for protected APIs.</li>
          </ol>
          <pre>x-user-id: YOUR_USER_ID</pre>
        </section>

        <section class="card">
          <h2>Role Access</h2>
          <ul>
            <li><strong>Admin:</strong> manage users and finance records</li>
            <li><strong>Analyst:</strong> view finance records and dashboard data</li>
            <li><strong>Viewer:</strong> view dashboard summary and trends</li>
          </ul>
        </section>
      </div>

      <section class="card section">
        <h2>Endpoint Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>Endpoint</th>
              <th>Access</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="method get">GET</span></td><td><code>/</code></td><td>Public</td><td>Welcome route</td></tr>
            <tr><td><span class="method get">GET</span></td><td><code>/health</code></td><td>Public</td><td>Health check</td></tr>
            <tr><td><span class="method post">POST</span></td><td><code>/api/users/bootstrap-admin</code></td><td>Public</td><td>Create first admin</td></tr>
            <tr><td><span class="method get">GET</span></td><td><code>/api/auth/me</code></td><td>Logged in user</td><td>Get current user</td></tr>
            <tr><td><span class="method post">POST</span></td><td><code>/api/users</code></td><td>Admin</td><td>Create user</td></tr>
            <tr><td><span class="method get">GET</span></td><td><code>/api/users</code></td><td>Admin</td><td>Get all users</td></tr>
            <tr><td><span class="method get">GET</span></td><td><code>/api/users/:id</code></td><td>Admin</td><td>Get one user</td></tr>
            <tr><td><span class="method patch">PATCH</span></td><td><code>/api/users/:id</code></td><td>Admin</td><td>Update user</td></tr>
            <tr><td><span class="method delete">DELETE</span></td><td><code>/api/users/:id</code></td><td>Admin</td><td>Delete user</td></tr>
            <tr><td><span class="method post">POST</span></td><td><code>/api/records</code></td><td>Admin</td><td>Create finance record</td></tr>
            <tr><td><span class="method get">GET</span></td><td><code>/api/records</code></td><td>Analyst, Admin</td><td>Get records with filters</td></tr>
            <tr><td><span class="method get">GET</span></td><td><code>/api/records/:id</code></td><td>Analyst, Admin</td><td>Get one record</td></tr>
            <tr><td><span class="method patch">PATCH</span></td><td><code>/api/records/:id</code></td><td>Admin</td><td>Update record</td></tr>
            <tr><td><span class="method delete">DELETE</span></td><td><code>/api/records/:id</code></td><td>Admin</td><td>Delete record</td></tr>
            <tr><td><span class="method get">GET</span></td><td><code>/api/dashboard/summary</code></td><td>Viewer, Analyst, Admin</td><td>Dashboard totals and recent activity</td></tr>
            <tr><td><span class="method get">GET</span></td><td><code>/api/dashboard/trends/monthly</code></td><td>Viewer, Analyst, Admin</td><td>Monthly income and expense trends</td></tr>
          </tbody>
        </table>
      </section>

      <section class="grid section">
        <section class="card">
          <h2>Example 1</h2>
          <h3>Create First Admin</h3>
          <pre>POST /api/users/bootstrap-admin
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@example.com"
}</pre>
        </section>

        <section class="card">
          <h2>Example 2</h2>
          <h3>Create Finance Record</h3>
          <pre>POST /api/records
x-user-id: YOUR_ADMIN_ID
Content-Type: application/json

{
  "amount": 15000,
  "type": "income",
  "category": "Salary",
  "date": "2026-04-01",
  "notes": "April salary"
}</pre>
        </section>
      </section>

      <section class="grid section">
        <section class="card">
          <h2>Filters</h2>
          <p>Use these optional query parameters with <code>GET /api/records</code>:</p>
          <ul>
            <li><code>type</code></li>
            <li><code>category</code></li>
            <li><code>startDate</code></li>
            <li><code>endDate</code></li>
          </ul>
          <pre>/api/records?type=expense&category=Food&startDate=2026-04-01&endDate=2026-04-30</pre>
        </section>

        <section class="card">
          <h2>Common Errors</h2>
          <pre>{
  "success": false,
  "message": "Please send x-user-id in request headers"
}</pre>
          <pre>{
  "success": false,
  "message": "You do not have permission to do this action"
}</pre>
        </section>
      </section>

      <section class="card section">
        <h2>How To Explain To HR</h2>
        <p>
          This is a finance backend built using Node.js, Express.js, and MongoDB.
          It provides role based access control, user management, finance record CRUD
          operations, filtering, and dashboard insights. Admin manages users and
          records, analyst reads data, and viewer can access dashboard summary APIs.
        </p>
        <p class="muted">
          After deployment, share this page URL as your live API documentation link:
          <code>${req.protocol}://${req.get("host")}/api-docs</code>
        </p>
      </section>
    </div>
  </body>
</html>`);
});

module.exports = router;
