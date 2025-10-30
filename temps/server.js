const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const { createClient } = require("@supabase/supabase-js");

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Initialize Supabase client when service role key exists
let supabase = null;
if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
  supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

// Lightweight health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Example route demonstrating Supabase usage
app.get("/api/patients", async (_req, res) => {
  if (!supabase) {
    res
      .status(501)
      .json({ error: "Supabase is not configured on the server." });
    return;
  }

  try {
    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .limit(25);

    if (error) throw error;
    res.json({ data });
  } catch (err) {
    console.error("Error fetching patients:", err.message);
    res.status(500).json({ error: "Unable to fetch patients." });
  }
});

// Route to proxy appointment creation
app.post("/api/appointments", async (req, res) => {
  if (!supabase) {
    res
      .status(501)
      .json({ error: "Supabase is not configured on the server." });
    return;
  }

  const payload = req.body;

  try {
    const { data, error } = await supabase
      .from("appointments")
      .insert(payload)
      .select();
    if (error) throw error;

    res.status(201).json({ data });
  } catch (err) {
    console.error("Error creating appointment:", err.message);
    res.status(500).json({ error: "Unable to create appointment." });
  }
});

// SPA fallback: serve dashboard as default
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

app.listen(port, () => {
  console.log(
    `Gynecology Clinic Admin Dashboard running on http://localhost:${port}`
  );
});
