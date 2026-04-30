const cors = require("cors");
const dotenv = require("dotenv");
const express = require("express");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const { evaluate } = require("mathjs");
const { z } = require("zod");

dotenv.config();

const app = express();
const port = process.env.PORT || 8080;

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
  }),
);
app.use(express.json({ limit: "200kb" }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "apptexas-backend" });
});

const evalSchema = z.object({
  expression: z.string().min(1).max(200),
});

app.post("/api/evaluate", (req, res) => {
  const parsed = evalSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Payload invalido." });
  }

  try {
    const result = evaluate(parsed.data.expression);
    return res.json({ result: String(result) });
  } catch (_error) {
    return res.status(422).json({ error: "Expresion invalida." });
  }
});

app.listen(port, () => {
  console.log(`AppTexas backend listening on ${port}`);
});
