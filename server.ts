import express from "express";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Simple API endpoint to satisfy "backend" requirement
  app.get("/api/plans", (req, res) => {
    res.json([
      { id: 1, name: "Mensal", price: 24.90 },
      { id: 2, name: "Semestral", price: 99.90 },
      { id: 3, name: "Anual", price: 147.00 }
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
