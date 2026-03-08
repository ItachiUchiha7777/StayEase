import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("stay_ease.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS pgs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    rent INTEGER NOT NULL,
    advance INTEGER,
    security INTEGER,
    location TEXT NOT NULL,
    type TEXT NOT NULL, -- Boys, Girls, Unisex
    amenities TEXT, -- JSON string
    images TEXT, -- JSON string
    owner_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pg_id INTEGER,
    user_name TEXT,
    user_email TEXT,
    status TEXT DEFAULT 'pending',
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(pg_id) REFERENCES pgs(id)
  );

  CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pg_id INTEGER,
    user_email TEXT,
    amount INTEGER,
    month TEXT,
    status TEXT DEFAULT 'success',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(pg_id) REFERENCES pgs(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/pgs", (req, res) => {
    const pgs = db.prepare("SELECT * FROM pgs ORDER BY created_at DESC").all();
    res.json(pgs.map(pg => ({
      ...pg,
      amenities: JSON.parse(pg.amenities || "[]"),
      images: JSON.parse(pg.images || "[]")
    })));
  });

  app.get("/api/user/current-stay", (req, res) => {
    // Mocking a current stay for 'guest@example.com'
    // In a real app, this would come from a session/token
    const stay = db.prepare(`
      SELECT pgs.* FROM pgs 
      JOIN bookings ON pgs.id = bookings.pg_id 
      WHERE bookings.user_email = 'guest@example.com' AND bookings.status = 'confirmed'
      LIMIT 1
    `).get();
    
    if (!stay) {
      // Return a default one if none found for demo purposes
      const firstPg = db.prepare("SELECT * FROM pgs LIMIT 1").get();
      if (firstPg) {
        return res.json({
          ...firstPg,
          amenities: JSON.parse(firstPg.amenities || "[]"),
          images: JSON.parse(firstPg.images || "[]")
        });
      }
      return res.json(null);
    }

    res.json({
      ...stay,
      amenities: JSON.parse(stay.amenities || "[]"),
      images: JSON.parse(stay.images || "[]")
    });
  });

  app.get("/api/user/payments", (req, res) => {
    const payments = db.prepare("SELECT * FROM payments WHERE user_email = 'guest@example.com' ORDER BY created_at DESC").all();
    res.json(payments);
  });

  app.post("/api/payments", (req, res) => {
    const { pg_id, amount, month } = req.body;
    const info = db.prepare(`
      INSERT INTO payments (pg_id, user_email, amount, month)
      VALUES (?, 'guest@example.com', ?, ?)
    `).run(pg_id, amount, month);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/pgs/:id", (req, res) => {
    const pg = db.prepare("SELECT * FROM pgs WHERE id = ?").get(req.params.id);
    if (!pg) return res.status(404).json({ error: "PG not found" });
    res.json({
      ...pg,
      amenities: JSON.parse(pg.amenities || "[]"),
      images: JSON.parse(pg.images || "[]")
    });
  });

  app.post("/api/pgs", (req, res) => {
    const { title, description, rent, advance, security, location, type, amenities, images } = req.body;
    const info = db.prepare(`
      INSERT INTO pgs (title, description, rent, advance, security, location, type, amenities, images)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      title, 
      description, 
      rent, 
      advance, 
      security, 
      location, 
      type, 
      JSON.stringify(amenities), 
      JSON.stringify(images)
    );
    res.json({ id: info.lastInsertRowid });
  });

  app.post("/api/bookings", (req, res) => {
    const { pg_id, user_name, user_email } = req.body;
    const info = db.prepare(`
      INSERT INTO bookings (pg_id, user_name, user_email)
      VALUES (?, ?, ?)
    `).run(pg_id, user_name, user_email);
    res.json({ id: info.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
