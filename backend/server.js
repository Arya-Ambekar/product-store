import express from "express";
import helmet, { contentSecurityPolicy } from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import path from "path";

import productRoutes from "./routes/productRoutes.js";
import sequelize from "./db/sequelize.js";
import { aj } from "./lib/arcjet.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.resolve();

app.use(express.json());
app.use(bodyParser.json());
app.use(cors());
app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan("dev"));

// apply arcjet rate limit to all routes

app.use(async (req, res, next) => {
  try {
    const decision = await aj.protect(req, {
      requested: 1, // specifies that each request consumes 1 token
    });

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        res.status(429).json({ error: "Too many requests." });
      } else if (decision.reason.isBot()) {
        res.status(403).json({ error: "Bot access denied." });
      } else {
        res.status(403).json({ error: "Forbidden" });
      }
      return;
    }

    // check for spoofed bots
    if (
      decision.results.some(
        (result) => result.reason.isBot() && result.reason.isSpoofed()
      )
    ) {
      res.status(403).json({ error: "Spoofed bot detected." });
    }

    next();
  } catch (error) {
    console.log("Arcjet error: ", error);
    next(error);
  }
});

// Routes
app.use("/api/products", productRoutes);

// Production deployment settings
if (process.env.NODE_ENV === "production") {
  // server our react app
  app.use(express.static(path.join(__dirname, "/frontend/dist")));
  app.get(/(.*)/, (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

// async function initDB() {
//   try {
//     await sql`
//     CREATE TABLE IF NOT EXISTS products(
//     id SERIAL PRIMARY KEY,
//     name VARCHAR(255) NOT NULL,
//     image VARCHAR(255) NOT NULL,
//     price DECIMAL(10, 2) NOT NULL,
//     created_at TIMESTAMP DEFALT CURRENT_TIMESTAMP
//     )`;
//   } catch (error) {
//     console.error("Error initDB ", error);
//   }
// }

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected");

    // DEV ONLY
    if (process.env.NODE_ENV === "development") {
      await sequelize.sync();
      console.log("Models synced");
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Server failed:", err);
  }
};

startServer();
