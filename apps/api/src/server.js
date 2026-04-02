import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

import { requireAuth, requireRole } from "./middlewares/auth.middleware.js";
import { connectToDatabase, dbStatus } from "./config/connectiondb.js";
import insumoRoutes from "./routes/insumo.routes.js";
import entregaRoutes from "./routes/entrega.routes.js";
import devolucionRoutes from "./routes/devolucion.routes.js";
import comprobanteRoutes from "./routes/comprobante.routes.js";
import userRoutes from "./routes/user.routes.js";
import tecnicoRoutes from "./routes/tecnico.routes.js";
import authRoutes from "./routes/auth.routes.js";


const app = express();
app.use(express.json());


// si esta separado del front
app.use(cors({
  origin: (origin, cb) => {
    const allowed = [
      "http://localhost:5173", // Vite / Front
      "http://localhost:5174",
      "http://localhost:3000", // React CRA
    ];
    if (!origin || allowed.includes(origin)) return cb(null, true);
    cb(new Error("Origen no permitido por CORS"));
  },
  methods: ["GET","POST","PUT","PATCH","DELETE"],
  allowedHeaders: ["Content-Type","Authorization"],
}));





// Conexión a la DB
connectToDatabase()
  .then(() => console.log(`MongoDB conectado a DB ${process.env.MONGO_DB_NAME}`))
  .catch((err) => {
    console.error("Error conectando a MongoDB:", err.message);
    process.exit(1);
  });

// Health de la API
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "SIGET API" });
});

// Rutas
app.use("/api/insumos", insumoRoutes);
app.use("/api/entregas", entregaRoutes);
app.use("/api/devoluciones", devolucionRoutes);
app.use("/api/comprobantes", comprobanteRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tecnicos", tecnicoRoutes);
app.use("/api/auth", authRoutes);
// Health de la DB
app.get("/api/db-health", (_req, res) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.json({ dbState: states[dbStatus()] ?? "unknown" });
});



app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "Recurso no encontrado" });
});


// Middleware de errores 
app.use((err, _req, res, _next) => {
  console.error("[ERROR]", err);
  res.status(500).json({ ok: false, error: err.message || "Error" });
});

//listener
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
