// Only used for local development, production files are served directly via S3
const http = require("http");
const fs = require("fs");
const path = require("path");

const mimeTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
    // Headers
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

    // Preflight
    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    // Path/content
    let filePath = req.url === "/"
        ? path.join(__dirname, "../client/dist", "index.html")
        : path.join(__dirname, "../client/dist", req.url);

    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || "application/octet-stream";

    fs.readFile(filePath, (err, buffer) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("404 File Not Found");

            return;
        }

        res.writeHead(200, {
            "Content-Type": contentType,
            "Content-Length": buffer.length
        });
        res.end(buffer);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});