import expressPkg from "express";
import cors from "cors";
import bodyParser from "body-parser";
import path from "path";
import multer, { diskStorage } from "multer";
import noteRoutes from "./modules/notes/presentation/note.routes";
import { errorMiddleware } from "./shared/middleware/error.middleware";
import { getDbPool } from "./shared/database/db";

const express = expressPkg;
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));

// Upload
const storage = diskStorage({
  destination: (_req, _file, cb) => cb(null, "uploads/"),
  filename: (_req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

app.post("/api/upload", upload.single("file"), (req, res) => {
  const file = (req as any).file;
  if (!file) return res.status(400).send("No file uploaded");
  res.json({ url: `/uploads/${file.filename}` });
});

// Routes
app.use("/api/notes", noteRoutes);

// Errors
app.use(errorMiddleware);

// Ensure Table Exists
async function ensureTable() {
  const db = await getDbPool();
  if ((db as any).request) {
    await (db as any).request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='notes' AND xtype='U')
      CREATE TABLE notes (
        id UNIQUEIDENTIFIER PRIMARY KEY,
        title NVARCHAR(255) NOT NULL,
        body NVARCHAR(MAX) NOT NULL,
        category NVARCHAR(100),
        createdAt DATETIME DEFAULT GETDATE()
      )
    `);
  } else {
    await (db as any).query(`
      CREATE TABLE IF NOT EXISTS notes (
        id UUID PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        body TEXT NOT NULL,
        category VARCHAR(100),
        "createdAt" TIMESTAMP DEFAULT NOW()
      )
    `);
  }
}

ensureTable()
  .then(() =>
    app.listen(PORT, () =>
      console.log(`Backend running on http://localhost:${PORT}`)
    )
  )
  .catch(err => console.error("DB init failed:", err));
