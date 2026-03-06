const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// In-memory user store (in production, use a real DB + hashed passwords)
const VALID_CREDENTIALS = {
  username: "admin",
  password: "admin",
};

/**
 * POST /login
 * Body: { username: string, password: string }
 * Returns 200 with user info on success, 401 on invalid credentials, 400 on bad input.
 */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Validate request body
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username and password are required.",
    });
  }

  // Validate credentials
  if (
    username === VALID_CREDENTIALS.username &&
    password === VALID_CREDENTIALS.password
  ) {
    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: { username },
    });
  }

  // Invalid credentials
  return res.status(401).json({
    success: false,
    message: "Invalid username or password. Please try again.",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`✅ Backend server running at http://localhost:${PORT}`);
});
