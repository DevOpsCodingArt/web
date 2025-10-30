const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Route to serve main pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "dashboard.html"));
});

app.get("/patients", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "patients.html"));
});

app.get("/patients/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "patients-detail.html"));
});

app.get("/appointments", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "appointments.html"));
});

app.get("/prescriptions", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "prescriptions.html"));
});

app.get("/prescriptions/:id", (req, res) => {
  res.sendFile(
    path.join(__dirname, "public", "pages", "prescription-detail.html")
  );
});

app.get("/lab-orders", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "lab-orders.html"));
});

app.get("/lab-orders/:id", (req, res) => {
  res.sendFile(
    path.join(__dirname, "public", "pages", "lab-order-detail.html")
  );
});

app.get("/operations", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "operations.html"));
});

app.get("/operations/:id", (req, res) => {
  res.sendFile(
    path.join(__dirname, "public", "pages", "operation-detail.html")
  );
});

app.get("/billing", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "billing.html"));
});

app.get("/billing/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "invoice-detail.html"));
});

app.get("/reports", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "reports.html"));
});

app.get("/settings", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "settings.html"));
});

// API Routes
app.use("/api", require("./routes/api"));

// 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "pages", "404.html"));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(500)
    .json({ error: "Internal server error", message: err.message });
});

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`  Environment: ${process.env.NODE_ENV || "development"}`);
});
