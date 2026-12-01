import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

// Normalize /Plants/* requests to /plants/* for case-sensitive Linux filesystems
app.use((req, _res, next) => {
  if (req.url.startsWith("/Plants/")) {
    req.url = "/plants/" + req.url.slice("/Plants/".length);
  }
  next();
});

app.use(express.static(__dirname));

app.listen(PORT, HOST, () => {
  console.log(`Plantipedia server running at http://${HOST}:${PORT}`);
});
