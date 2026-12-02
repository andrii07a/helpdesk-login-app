const express = require("express");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { initDatabase, get } = require("./database");

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || "helpdesk-development-secret";

app.use(express.json());

async function start() {
  await initDatabase();

  app.get("/api/health", (_req, res) => res.json({ ok: true }));

  app.post("/api/auth/login", (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const user = get("SELECT * FROM users WHERE email = ?", [email]);
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: "Neteisingas el. paštas arba slaptažodis." });
    }
    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: "8h" });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  });

  const clientDist = path.join(__dirname, "..", "..", "client", "dist");
  app.use(express.static(clientDist));
  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"), (error) => {
      if (error) res.status(404).json({ error: "Puslapis nerastas." });
    });
  });

  app.listen(PORT, () => console.log(`Helpdesk veikia: http://localhost:${PORT}`));
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
