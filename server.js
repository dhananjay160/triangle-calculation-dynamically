const express = require("express");
const app = express();
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");

app.use(cors());
app.use(express.json());
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      connectSrc: ["'self'"], // localhost removed
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:"],
    },
  })
);

// Serve static HTML from 'public' folder
app.use(express.static(path.join(__dirname, "public")));

// Prevent GET on /calculate
app.get("/calculate", (req, res) => {
  res.status(405).send("Use POST method instead of GET");
});

// POST endpoint for calculation
app.post("/calculate", (req, res) => {
  let { ab, bc, ac } = req.body;

  ab = Number(ab);
  bc = Number(bc);
  ac = Number(ac);

  if (Math.abs(ac ** 2 - (ab ** 2 + bc ** 2)) > 1e-6) {
    return res.status(400).json({ error: "Not a valid right triangle" });
  }

  const secC = ac / bc;
  const cotA = ab / bc;
  const result = (secC + cotA).toFixed(3);

  res.json({ ab, bc, ac, secC, cotA, result });
});

// Use Render's assigned PORT or 5000 locally
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

