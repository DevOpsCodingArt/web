const express = require("express");
const { createClient } = require("@supabase/supabase-js");

const router = express.Router();

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// ==================== PATIENTS ====================
router.get("/patients", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/patients/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .eq("patient_id", req.params.id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/patients", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("patients")
      .insert([req.body])
      .select();

    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/patients/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("patients")
      .update(req.body)
      .eq("patient_id", req.params.id)
      .select();

    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete("/patients/:id", async (req, res) => {
  try {
    const { error } = await supabase
      .from("patients")
      .delete()
      .eq("patient_id", req.params.id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==================== APPOINTMENTS ====================
router.get("/appointments", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .select(
        `
        *,
        patients(patient_id, first_name, last_name),
        doctors(doctor_id, first_name, last_name)
      `
      )
      .order("start_time", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/appointments/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .select(
        `
        *,
        patients(patient_id, first_name, last_name),
        doctors(doctor_id, first_name, last_name)
      `
      )
      .eq("appointment_id", req.params.id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/appointments", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .insert([req.body])
      .select();

    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/appointments/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .update(req.body)
      .eq("appointment_id", req.params.id)
      .select();

    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==================== INVOICES ====================
router.get("/invoices", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("invoices")
      .select(
        `
        *,
        patients(patient_id, first_name, last_name)
      `
      )
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/invoices/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("invoices")
      .select(
        `
        *,
        patients(patient_id, first_name, last_name),
        invoice_line_items(*),
        payments(*)
      `
      )
      .eq("invoice_id", req.params.id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/invoices", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("invoices")
      .insert([req.body])
      .select();

    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==================== DASHBOARD STATS ====================
router.get("/dashboard/stats", async (req, res) => {
  try {
    // Get total patients
    const { count: totalPatients } = await supabase
      .from("patients")
      .select("*", { count: "exact", head: true });

    // Get upcoming appointments (next 7 days, scheduled status)
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    const { count: upcomingAppointments } = await supabase
      .from("appointments")
      .select("*", { count: "exact", head: true })
      .eq("status", "Scheduled")
      .gte("start_time", new Date().toISOString())
      .lte("start_time", nextWeek.toISOString());

    // Get this month's revenue
    const firstDay = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1
    );
    const { data: invoices } = await supabase
      .from("invoices")
      .select("amount_paid")
      .gte("created_at", firstDay.toISOString());

    const monthlyRevenue =
      invoices?.reduce((sum, inv) => sum + (inv.amount_paid || 0), 0) || 0;

    // Get no-show rate
    const { data: allAppointments } = await supabase
      .from("appointments")
      .select("status");

    const noShowCount =
      allAppointments?.filter((a) => a.status === "No-Show").length || 0;
    const noShowRate = allAppointments?.length
      ? ((noShowCount / allAppointments.length) * 100).toFixed(2)
      : 0;

    res.json({
      totalPatients: totalPatients || 0,
      upcomingAppointments: upcomingAppointments || 0,
      monthlyRevenue: monthlyRevenue || 0,
      noShowRate: noShowRate || 0,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
