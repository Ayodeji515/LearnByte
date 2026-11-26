const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const HTML_FILE = path.join(__dirname, "preview", "index.html");

const server = http.createServer((req, res) => {
  if (req.url === "/" || req.url === "/preview" || req.url.startsWith("/academy") || req.url.startsWith("/community") || req.url.startsWith("/labs") || req.url.startsWith("/careers")) {
    fs.readFile(HTML_FILE, (err, content) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Error loading preview page: " + err.message);
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(content);
    });
  } else {
    // Serve any static file if exists or fallback to index.html
    const filePath = path.join(__dirname, req.url);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      res.writeHead(200);
      fs.createReadStream(filePath).pipe(res);
    } else {
      fs.readFile(HTML_FILE, (err, content) => {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(content);
      });
    }
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`\n======================================================`);
  console.log(`🚀 LearnByte V2 Preview Server is live!`);
  console.log(`👉 Local:   http://localhost:${PORT}`);
  console.log(`======================================================\n`);
});

