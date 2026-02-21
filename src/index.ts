import "dotenv/config";
import express from "express";
import cors from "cors";
import type { AuthRequest } from "./middleware/auth.ts";
import registerRouter from "./auth/register.ts";
import loginRouter from "./auth/login.ts";
import propertiesRouter from "./properties.ts";
import { requireRole } from "./middleware/role.ts";
import { authenticateToken } from "./middleware/auth.ts";

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ CORS MUST be before routes
app.use(
  cors({
    origin: "http://localhost:8080",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Body parser (increase limit for large payloads)
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Mount auth routes
app.use("/auth", registerRouter);
app.use("/auth", loginRouter);
app.use(propertiesRouter);

// Protected route
app.get("/protected", authenticateToken, (req: AuthRequest, res) => {
  res.json({ message: "This is a protected route!", user: req.user });
});

// Admin-only route
app.get(
  "/admin",
  authenticateToken,
  requireRole("admin"),
  (req: AuthRequest, res) => {
    res.json({ message: "Welcome, admin!", user: req.user });
  },
);

app.get("/", (req, res) => {
  res.send("API is running!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
