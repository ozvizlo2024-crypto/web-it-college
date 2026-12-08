import http from "http";
import { todos } from "./data.js";

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === "/" && (req.method === "GET" || req.method === "HEAD")) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(`
      <!DOCTYPE html>
      <html lang="uk">
      <head>
        <meta charset="UTF-8">
        <title>Node.js Server — Олександр Звізло (КН-310)</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; background: linear-gradient(135deg, #0b1226, #1e1b4b); color: #f8fafc; min-height: 100vh; margin: 0; display: grid; place-items: center; padding: 20px; }
          .glass { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); backdrop-filter: blur(12px); max-width: 540px; width: 100%; padding: 34px; border-radius: 18px; text-align: center; }
          .tag { display: inline-block; font-family: monospace; font-size: 12px; color: #38bdf8; background: rgba(56,189,248,0.15); padding: 4px 12px; border-radius: 999px; margin-bottom: 12px; }
          h1 { margin: 0 0 10px; font-size: 26px; }
          p { color: #cbd5e1; margin: 0 0 20px; }
          a { display: inline-block; padding: 10px 18px; border-radius: 10px; background: linear-gradient(135deg, #6d28d9, #0891b2); color: #fff; text-decoration: none; font-family: monospace; font-weight: 600; }
        </style>
      </head>
      <body>
        <div class="glass">
          <div class="tag">Лабораторна робота №10 · Node.js HTTP</div>
          <h1>Node.js сервер працює!</h1>
          <p>Студент: <strong>Олександр Звізло</strong> · КН-310 (ID #09)</p>
          <a href="/api/v1/todoItem">GET /api/v1/todoItem →</a>
        </div>
      </body>
      </html>
    `);
  } else if (req.url === "/api/v1/todoItem" && (req.method === "GET" || req.method === "HEAD")) {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(JSON.stringify(todos));
  } else {
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ message: "Маршрут не знайдено" }));
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Сервер запущено: http://0.0.0.0:${PORT}`);
});
