// ========================================
// CLINICAL MANAGEMENT SYSTEM - MAIN APPLICATION
// Full client-side implementation: data stores, CRUD, filters, modals
// Data persisted to localStorage
// ========================================

/*
  Notes:
  - This file powers the single-page app defined in index.html
  - It stores data in localStorage keys: cms_patients, cms_doctors, cms_staff, cms_services, cms_appointments, cms_invoices
  - Provides modal open/close functions, renderers, filters, and basic validation.
*/

// ---------- Theme configurations ----------
const themes = {
  "ocean-blue": {
    primary: "#0284c7",
    secondary: "#0ea5e9",
    accent: "#38bdf8",
    bg: "#f0f9ff",
    cardBg: "#e0f2fe",
    text: "#0c4a6e",
    navBg: "#bae6fd",
    darkVersion: "dark-ocean-blue",
  },
  "indigo-violet": {
    primary: "#4f46e5",
    secondary: "#6366f1",
    accent: "#818cf8",
    bg: "#eef2ff",
    cardBg: "#e0e7ff",
    text: "#3730a3",
    navBg: "#c7d2fe",
    darkVersion: "dark-indigo-violet",
  },
  "mint-green": {
    primary: "#10b981",
    secondary: "#34d399",
    accent: "#6ee7b7",
    bg: "#ecfdf5",
    cardBg: "#d1fae5",
    text: "#065f46",
    navBg: "#a7f3d0",
    darkVersion: "dark-mint-green",
  },
  "forest-green": {
    primary: "#059669",
    secondary: "#10b981",
    accent: "#34d399",
    bg: "#f0fdf4",
    cardBg: "#dcfce7",
    text: "#064e3b",
    navBg: "#bbf7d0",
    darkVersion: "dark-forest-green",
  },
  "sunset-orange": {
    primary: "#ea580c",
    secondary: "#f97316",
    accent: "#fb923c",
    bg: "#fff7ed",
    cardBg: "#ffedd5",
    text: "#7c2d12",
    navBg: "#fed7aa",
    darkVersion: "dark-sunset-orange",
  },
  "royal-purple": {
    primary: "#7c3aed",
    secondary: "#8b5cf6",
    accent: "#a78bfa",
    bg: "#faf5ff",
    cardBg: "#f3e8ff",
    text: "#581c87",
    navBg: "#e9d5ff",
    darkVersion: "dark-royal-purple",
  },
  "crimson-red": {
    primary: "#dc2626",
    secondary: "#ef4444",
    accent: "#f87171",
    bg: "#fef2f2",
    cardBg: "#fee2e2",
    text: "#7f1d1d",
    navBg: "#fecaca",
    darkVersion: "dark-crimson-red",
  },
  // Dark Themes
  "dark-ocean-blue": {
    primary: "#0ea5e9",
    secondary: "#38bdf8",
    accent: "#7dd3fc",
    bg: "#0c1e2d",
    cardBg: "#1a3447",
    text: "#e0f2fe",
    navBg: "#0f2838",
    dark: true,
    lightVersion: "ocean-blue",
  },
  "dark-forest-green": {
    primary: "#10b981",
    secondary: "#34d399",
    accent: "#6ee7b7",
    bg: "#0a1f14",
    cardBg: "#153526",
    text: "#d1fae5",
    navBg: "#0e2a1c",
    dark: true,
    lightVersion: "forest-green",
  },
  "dark-sunset-orange": {
    primary: "#f97316",
    secondary: "#fb923c",
    accent: "#fdba74",
    bg: "#1f1108",
    cardBg: "#352210",
    text: "#ffedd5",
    navBg: "#291a0c",
    dark: true,
    lightVersion: "sunset-orange",
  },
  "dark-royal-purple": {
    primary: "#8b5cf6",
    secondary: "#a78bfa",
    accent: "#c4b5fd",
    bg: "#1a0f2e",
    cardBg: "#2e1f47",
    text: "#f3e8ff",
    navBg: "#22163b",
    dark: true,
    lightVersion: "royal-purple",
  },
  "dark-crimson-red": {
    primary: "#ef4444",
    secondary: "#f87171",
    accent: "#fca5a5",
    bg: "#1f0808",
    cardBg: "#351414",
    text: "#fee2e2",
    navBg: "#290c0c",
    dark: true,
    lightVersion: "crimson-red",
  },
  "dark-indigo-violet": {
    primary: "#6366f1",
    secondary: "#818cf8",
    accent: "#a5b4fc",
    bg: "#0e0f2e",
    cardBg: "#1e2047",
    text: "#e0e7ff",
    navBg: "#14163b",
    dark: true,
    lightVersion: "indigo-violet",
  },
  "dark-mint-green": {
    primary: "#34d399",
    secondary: "#6ee7b7",
    accent: "#a7f3d0",
    bg: "#0a1f16",
    cardBg: "#14352a",
    text: "#d1fae5",
    navBg: "#0e2920",
    dark: true,
    lightVersion: "mint-green",
  },
};

// ---------- Theme & Navigation functions ----------
function populateThemeSelector(mode) {
  const themeSelector = $id("themeSelector");
  if (!themeSelector) return;
  themeSelector.innerHTML = "";

  const filteredThemes = Object.entries(themes).filter(([key, value]) => {
    if (mode === "dark") {
      return value.dark === true;
    } else {
      return !value.dark;
    }
  });

  filteredThemes.forEach(([key, value]) => {
    const option = document.createElement("option");
    option.value = key;
    const displayName = key.replace(/^dark-/, "");
    option.textContent = displayName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    themeSelector.appendChild(option);
  });

  const savedTheme = localStorage.getItem("theme");
  if (
    savedTheme &&
    themes[savedTheme] &&
    ((mode === "dark" && themes[savedTheme].dark) ||
      (mode === "light" && !themes[savedTheme].dark))
  ) {
    themeSelector.value = savedTheme;
  } else {
    themeSelector.value = filteredThemes[0][0];
  }
}

function updateModeToggle(mode) {
  const modeToggle = $id("modeToggle");
  if (!modeToggle) return;
  if (mode === "dark") {
    modeToggle.innerHTML = `
      <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
      </svg>
      <span>Light Mode</span>
    `;
    modeToggle.title = "Switch to Light Mode";
  } else {
    modeToggle.innerHTML = `
      <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
      </svg>
      <span>Dark Mode</span>
    `;
    modeToggle.title = "Switch to Dark Mode";
  }
}

function applyTheme(themeName) {
  const theme = themes[themeName];
  if (!theme) return;
  const root = document.documentElement;

  root.style.setProperty("--primary-color", theme.primary);
  root.style.setProperty("--secondary-color", theme.secondary);
  root.style.setProperty("--accent-color", theme.accent);

  document.body.style.backgroundColor = theme.bg;
  document.body.style.color = theme.text;

  const sidebar = $id("sidebar");
  if (sidebar) {
    sidebar.style.backgroundColor = theme.navBg;
    sidebar.style.color = theme.text;
  }

  const cards = qa(".card-bg");
  cards.forEach((card) => {
    card.style.backgroundColor = theme.cardBg;
    card.style.color = theme.text;
  });

  const buttons = qa(".btn-primary");
  buttons.forEach((btn) => {
    btn.style.backgroundColor = theme.primary;
    btn.style.color = "#ffffff";
  });

  const navLinks = qa(".nav-link");
  navLinks.forEach((link) => {
    link.style.color = theme.text;
  });

  const selects = qa("select");
  selects.forEach((select) => {
    select.style.backgroundColor = theme.cardBg;
    select.style.color = theme.text;
    select.style.borderColor = theme.accent;
  });

  const inputs = qa(
    'input[type="text"], input[type="date"], input[type="email"], input[type="number"], input[type="time"], textarea'
  );
  inputs.forEach((input) => {
    input.style.backgroundColor = theme.cardBg;
    input.style.color = theme.text;
    input.style.borderColor = theme.accent;
  });
}

function applyFont(fontName) {
  document.body.style.fontFamily = `"${fontName}", sans-serif`;
}

function showPage(pageName) {
  const pages = qa(".page-content");
  pages.forEach((page) => {
    page.classList.add("hidden");
  });

  const selectedPage = $id(pageName);
  if (selectedPage) {
    selectedPage.classList.remove("hidden");
  }

  // Render analytics when showing analytics page
  if (pageName === "analytics") {
    renderAnalytics();
  }

  // Load settings when showing settings page
  if (pageName === "settings") {
    loadSettings();
  }

  const navLinks = qa(".nav-link");
  const themeSelector = $id("themeSelector");
  const currentThemeName =
    (themeSelector && themeSelector.value) ||
    localStorage.getItem("theme") ||
    "ocean-blue";
  const currentTheme = themes[currentThemeName] || themes["ocean-blue"];
  navLinks.forEach((link) => {
    link.classList.remove("font-bold");
    // reset background highlight if previously set
    link.style.backgroundColor = "";
  });

  const activeLink = Array.from(navLinks).find((link) =>
    link.getAttribute("onclick")?.includes(pageName)
  );
  if (activeLink) {
    activeLink.classList.add("font-bold");
    // subtle highlight using theme accent
    try {
      activeLink.style.backgroundColor =
        (currentTheme.accent || "#0000ff") + "22"; // ~13% opacity
    } catch (e) {}
  }
}

// Mobile menu toggle
function toggleMobileMenu() {
  const sidebar = $id("sidebar");
  sidebar.classList.toggle("active");
}

// ---------- Utility helpers ----------
const ls = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.error("localStorage get error", e);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("localStorage set error", e);
    }
  },
};

function uid(prefix = "") {
  return (
    prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  );
}

function $id(id) {
  return document.getElementById(id);
}
function q(sel, root = document) {
  return root.querySelector(sel);
}
function qa(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleString();
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount || 0);
}

// ---------- Data stores & initialization ----------
let patients = ls.get("cms_patients", []);
let doctors = ls.get("cms_doctors", []);
let staff = ls.get("cms_staff", []);
let services = ls.get("cms_services", []);
let appointments = ls.get("cms_appointments", []);
let invoices = ls.get("cms_invoices", []);

// Provide sample data if empty (friendly defaults)
if (!patients.length) {
  patients = [
    {
      id: uid("p_"),
      mrNumber: "MR-001",
      name: "John Doe",
      gender: "male",
      phone: "+1-234-567-8900",
      bloodGroup: "O+",
      city: "New York",
      cnic: "12345-1234567-1",
      address: "",
      allergies: "",
    },
    {
      id: uid("p_"),
      mrNumber: "MR-002",
      name: "Jane Smith",
      gender: "female",
      phone: "+1-234-567-8901",
      bloodGroup: "A+",
      city: "Los Angeles",
      cnic: "",
      address: "",
      allergies: "",
    },
  ];
  ls.set("cms_patients", patients);
}
if (!doctors.length) {
  doctors = [
    {
      id: uid("d_"),
      name: "Dr. Sarah Smith",
      specialization: "Cardiology",
      phone: "+1-800-111-2222",
      email: "sarah@clinic.com",
      experience: 15,
      consultationFee: 150,
      license: "LIC-12345",
      department: "Cardio",
    },
    {
      id: uid("d_"),
      name: "Dr. Michael Johnson",
      specialization: "Neurology",
      phone: "+1-800-111-3333",
      email: "michael@clinic.com",
      experience: 12,
      consultationFee: 180,
      license: "LIC-12346",
      department: "Neuro",
    },
  ];
  ls.set("cms_doctors", doctors);
}
if (!services.length) {
  services = [
    {
      id: uid("s_"),
      name: "Blood Test",
      type: "lab_test",
      description: "Complete blood count",
      fees: 50,
    },
    {
      id: uid("s_"),
      name: "X-Ray",
      type: "operation",
      description: "Digital X-ray",
      fees: 120,
    },
    {
      id: uid("s_"),
      name: "General Consultation",
      type: "consultation",
      description: "Doctor consultation",
      fees: 80,
    },
  ];
  ls.set("cms_services", services);
}

// Ensure derived values
function persistAll() {
  ls.set("cms_patients", patients);
  ls.set("cms_doctors", doctors);
  ls.set("cms_staff", staff);
  ls.set("cms_services", services);
  ls.set("cms_appointments", appointments);
  ls.set("cms_invoices", invoices);
}

// ---------- Modal helpers ----------
function openModal(id) {
  const m = $id(id);
  if (m) m.classList.add("active");
}
function closeModal(id) {
  const m = $id(id);
  if (m) m.classList.remove("active");
}

// ---------- Patients ----------
function renderPatients() {
  const tbody = $id("patientsTableBody");
  tbody.innerHTML = "";
  patients.forEach((pt) => {
    const tr = document.createElement("tr");
    tr.setAttribute("data-patient-id", pt.id);
    tr.innerHTML = `
      <td>${pt.mrNumber || ""}</td>
      <td class="font-medium">${pt.name || ""}</td>
      <td>${pt.gender || ""}</td>
      <td>${pt.phone || ""}</td>
      <td>${pt.bloodGroup || ""}</td>
      <td>${pt.city || ""}</td>
      <td>
        <button class="action-btn action-btn-view" onclick="viewPatient('${
          pt.id
        }')">View</button>
        <button class="action-btn action-btn-edit" onclick="editPatient('${
          pt.id
        }')">Edit</button>
        <button class="action-btn action-btn-delete" onclick="deletePatient('${
          pt.id
        }')">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  $id("totalPatients").textContent = patients.length;
}

function openAddPatientModal() {
  $id("patientForm").reset();
  $id("patientId").value = "";
  $id("patientModalTitle").textContent = "Add New Patient";
  openModal("patientModal");
}

function closePatientModal() {
  closeModal("patientModal");
}

function savePatient(e) {
  e.preventDefault();
  const id = $id("patientId").value;
  const data = {
    id: id || uid("p_"),
    mrNumber: $id("patientMRNumber").value.trim(),
    cnic: $id("patientCNIC").value.trim(),
    name: $id("patientName").value.trim(),
    gender: $id("patientGender").value,
    dob: $id("patientDOB").value,
    phone: $id("patientPhone").value.trim(),
    email: $id("patientEmail").value.trim(),
    bloodGroup: $id("patientBloodGroup").value,
    city: $id("patientCity").value.trim(),
    state: $id("patientState").value.trim(),
    zipCode: $id("patientZipCode").value.trim(),
    emergencyNumber: $id("patientEmergencyNumber").value.trim(),
    address: $id("patientAddress").value.trim(),
    allergies: $id("patientAllergies").value.trim(),
  };

  if (!data.name || !data.mrNumber || !data.phone) {
    alert("Please fill required fields (MR, Name, Phone)");
    return;
  }

  if (id) {
    patients = patients.map((p) => (p.id === id ? { ...p, ...data } : p));
  } else {
    patients.push(data);
  }
  persistAll();
  renderPatients();
  closePatientModal();
  populateSelects();
}

function viewPatient(id) {
  const pt = patients.find((p) => p.id === id);
  if (!pt) return alert("Patient not found");
  const container = $id("viewPatientContent");
  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div><strong>MR Number:</strong><div>${pt.mrNumber || ""}</div></div>
      <div><strong>Name:</strong><div>${pt.name || ""}</div></div>
      <div><strong>Gender:</strong><div>${pt.gender || ""}</div></div>
      <div><strong>Phone:</strong><div>${pt.phone || ""}</div></div>
      <div><strong>Email:</strong><div>${pt.email || ""}</div></div>
      <div><strong>Blood Group:</strong><div>${pt.bloodGroup || ""}</div></div>
      <div class="md:col-span-2"><strong>Address:</strong><div>${
        pt.address || ""
      }</div></div>
      <div class="md:col-span-2"><strong>Allergies:</strong><div>${
        pt.allergies || ""
      }</div></div>
    </div>
  `;
  // store the id on modal for convenience
  $id("viewPatientModal").dataset.current = id;
  openModal("viewPatientModal");
}
function closeViewPatientModal() {
  closeModal("viewPatientModal");
}
function editPatientFromView() {
  const id = $id("viewPatientModal").dataset.current;
  closeViewPatientModal();
  editPatient(id);
}

function editPatient(id) {
  const pt = patients.find((p) => p.id === id);
  if (!pt) return alert("Patient not found");
  $id("patientId").value = pt.id;
  $id("patientMRNumber").value = pt.mrNumber || "";
  $id("patientCNIC").value = pt.cnic || "";
  $id("patientName").value = pt.name || "";
  $id("patientGender").value = pt.gender || "";
  $id("patientDOB").value = pt.dob || "";
  $id("patientPhone").value = pt.phone || "";
  $id("patientEmail").value = pt.email || "";
  $id("patientBloodGroup").value = pt.bloodGroup || "";
  $id("patientCity").value = pt.city || "";
  $id("patientState").value = pt.state || "";
  $id("patientZipCode").value = pt.zipCode || "";
  $id("patientEmergencyNumber").value = pt.emergencyNumber || "";
  $id("patientAddress").value = pt.address || "";
  $id("patientAllergies").value = pt.allergies || "";
  $id("patientModalTitle").textContent = "Edit Patient";
  openModal("patientModal");
}

function deletePatient(id) {
  if (!confirm("Delete this patient? This action cannot be undone.")) return;
  patients = patients.filter((p) => p.id !== id);
  // Also remove appointments and invoices referencing this patient (basic cleanup)
  appointments = appointments.filter((a) => a.patientId !== id);
  invoices = invoices.filter((inv) => inv.patientId !== id);
  persistAll();
  renderPatients();
  renderAppointments();
  renderInvoices();
}

function filterPatients() {
  const name = $id("patientSearchInput")?.value.toLowerCase() || "";
  const mr = $id("patientMRSearch")?.value.toLowerCase() || "";
  const phone = $id("patientPhoneSearch")?.value.toLowerCase() || "";
  const gender = $id("patientGenderFilter")?.value || "";
  const tbody = $id("patientsTableBody");
  tbody.innerHTML = "";
  patients
    .filter((pt) => {
      if (gender && pt.gender !== gender) return false;
      if (name && !(pt.name || "").toLowerCase().includes(name)) return false;
      if (mr && !(pt.mrNumber || "").toLowerCase().includes(mr)) return false;
      if (phone && !(pt.phone || "").toLowerCase().includes(phone))
        return false;
      return true;
    })
    .forEach((pt) => {
      const tr = document.createElement("tr");
      tr.className = "hover:bg-opacity-50";
      tr.innerHTML = `
      <td class="px-6 py-4 text-sm">${pt.mrNumber || ""}</td>
      <td class="px-6 py-4 text-sm font-medium">${pt.name || ""}</td>
      <td class="px-6 py-4 text-sm">${pt.gender || ""}</td>
      <td class="px-6 py-4 text-sm">${pt.phone || ""}</td>
      <td class="px-6 py-4 text-sm">${pt.bloodGroup || ""}</td>
      <td class="px-6 py-4 text-sm">${pt.city || ""}</td>
      <td class="px-6 py-4 text-sm">
        <button class="text-blue-600 hover:underline mr-3" onclick="viewPatient('${
          pt.id
        }')">View</button>
        <button class="text-green-600 hover:underline mr-3" onclick="editPatient('${
          pt.id
        }')">Edit</button>
        <button class="text-red-600 hover:underline" onclick="deletePatient('${
          pt.id
        }')">Delete</button>
      </td>
    `;
      tbody.appendChild(tr);
    });
}

// ---------- Doctors ----------
function renderDoctors() {
  const grid = $id("doctorsGrid");
  grid.innerHTML = "";
  doctors.forEach((d) => {
    const initials = (d.name || "")
      .split(" ")
      .map((s) => s[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    const card = document.createElement("div");
    card.className =
      "card-bg rounded-2xl shadow-lg p-6 theme-transition hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-l-4 border-blue-500";
    card.innerHTML = `
      <div class="flex items-center mb-4">
        <div class="h-16 w-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
          ${initials}
        </div>
        <div class="ml-4 flex-1">
          <h3 class="font-bold text-xl">${d.name || ""}</h3>
          <p class="text-sm opacity-75 flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            ${d.specialization || ""}
          </p>
        </div>
      </div>
      
      <div class="space-y-3 mb-4">
        <div class="flex items-center justify-between text-sm bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-3 rounded-lg">
          <span class="font-medium flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Experience
          </span>
          <span class="font-bold">${d.experience || "0"} years</span>
        </div>
        
        <div class="flex items-center justify-between text-sm bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-3 rounded-lg">
          <span class="font-medium flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Consultation Fee
          </span>
          <span class="font-bold text-green-600">${formatCurrency(
            d.consultationFee
          )}</span>
        </div>
        
        <div class="text-sm p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <span class="font-medium flex items-center mb-1">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            License
          </span>
          <span class="text-xs opacity-75">${d.license || "N/A"}</span>
        </div>
      </div>
      
      <div class="mt-4 flex space-x-2">
        <button class="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 rounded-xl text-sm font-medium shadow-md hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105" onclick="viewDoctor('${
          d.id
        }')">
          View Profile
        </button>
        <button class="flex-1 border-2 border-blue-500 text-blue-500 py-2 rounded-xl text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300" onclick="openScheduleFromDoctor('${
          d.id
        }')">
          Schedule
        </button>
      </div>
    `;
    grid.appendChild(card);
  });

  // Update dashboard stats
  const activeDoctorsEl = $id("activeDoctors");
  if (activeDoctorsEl) activeDoctorsEl.textContent = doctors.length;
}

function openAddDoctorModal() {
  $id("doctorForm").reset();
  $id("doctorId").value = "";
  $id("doctorModalTitle").textContent = "Add New Doctor";
  openModal("doctorModal");
}
function closeDoctorModal() {
  closeModal("doctorModal");
}

function saveDoctor(e) {
  e.preventDefault();
  const id = $id("doctorId").value;
  const data = {
    id: id || uid("d_"),
    name: $id("doctorName").value.trim(),
    email: $id("doctorEmail").value.trim(),
    phone: $id("doctorPhone").value.trim(),
    specialization: $id("doctorSpecialization").value.trim(),
    department: $id("doctorDepartment").value.trim(),
    qualification: $id("doctorQualification").value.trim(),
    experience: Number($id("doctorExperience").value) || 0,
    license: $id("doctorLicense").value.trim(),
    consultationFee: Number($id("doctorConsultationFee").value) || 0,
    dateOfJoining: $id("doctorDateOfJoining").value,
    address: $id("doctorAddress").value.trim(),
    about: $id("doctorAbout").value.trim(),
  };
  if (!data.name || !data.email || !data.phone) {
    alert("Name, Email and Phone are required");
    return;
  }
  if (id) {
    doctors = doctors.map((x) => (x.id === id ? { ...x, ...data } : x));
  } else {
    doctors.push(data);
  }
  persistAll();
  renderDoctors();
  closeDoctorModal();
  populateSelects();
}

function viewDoctor(id) {
  const d = doctors.find((x) => x.id === id);
  if (!d) return alert("Doctor not found");
  const container = $id("viewDoctorContent");
  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div><strong>Name:</strong><div>${d.name || ""}</div></div>
      <div><strong>Specialization:</strong><div>${
        d.specialization || ""
      }</div></div>
      <div><strong>Phone:</strong><div>${d.phone || ""}</div></div>
      <div><strong>Email:</strong><div>${d.email || ""}</div></div>
      <div><strong>Experience:</strong><div>${
        d.experience || ""
      } years</div></div>
      <div><strong>Consultation Fee:</strong><div>${formatCurrency(
        d.consultationFee
      )}</div></div>
      <div class="md:col-span-2"><strong>About:</strong><div>${
        d.about || ""
      }</div></div>
    </div>
  `;
  $id("viewDoctorModal").dataset.current = id;
  openModal("viewDoctorModal");
}
function closeViewDoctorModal() {
  closeModal("viewDoctorModal");
}
function editDoctorFromView() {
  const id = $id("viewDoctorModal").dataset.current;
  closeViewDoctorModal();
  editDoctor(id);
}
function deleteDoctorFromView() {
  const id = $id("viewDoctorModal").dataset.current;
  if (confirm("Delete doctor and related availability?")) {
    doctors = doctors.filter((d) => d.id !== id);
    appointments = appointments.filter((a) => a.doctorId !== id);
    persistAll();
    renderDoctors();
    renderAppointments();
    closeViewDoctorModal();
  }
}

function editDoctor(id) {
  const d = doctors.find((x) => x.id === id);
  if (!d) return alert("Doctor not found");
  $id("doctorId").value = d.id;
  $id("doctorName").value = d.name || "";
  $id("doctorEmail").value = d.email || "";
  $id("doctorPhone").value = d.phone || "";
  $id("doctorSpecialization").value = d.specialization || "";
  $id("doctorDepartment").value = d.department || "";
  $id("doctorQualification").value = d.qualification || "";
  $id("doctorExperience").value = d.experience || "";
  $id("doctorLicense").value = d.license || "";
  $id("doctorConsultationFee").value = d.consultationFee || "";
  $id("doctorDateOfJoining").value = d.dateOfJoining || "";
  $id("doctorAddress").value = d.address || "";
  $id("doctorAbout").value = d.about || "";
  $id("doctorModalTitle").textContent = "Edit Doctor";
  openModal("doctorModal");
}

function filterDoctors() {
  const name = $id("doctorNameSearch")?.value.toLowerCase() || "";
  const phone = $id("doctorPhoneSearch")?.value.toLowerCase() || "";
  const spec = $id("doctorSpecializationSearch")?.value.toLowerCase() || "";
  const dept = $id("doctorDepartmentSearch")?.value.toLowerCase() || "";
  const grid = $id("doctorsGrid");
  grid.innerHTML = "";
  doctors
    .filter((d) => {
      if (name && !(d.name || "").toLowerCase().includes(name)) return false;
      if (phone && !(d.phone || "").toLowerCase().includes(phone)) return false;
      if (spec && !(d.specialization || "").toLowerCase().includes(spec))
        return false;
      if (dept && !(d.department || "").toLowerCase().includes(dept))
        return false;
      return true;
    })
    .forEach((d) => {
      // reuse rendering snippet
      const card = document.createElement("div");
      card.className = "card-bg rounded-2xl shadow-lg p-6 theme-transition";
      card.innerHTML = `
      <div class="flex items-center mb-4">
        <div class="h-16 w-16 rounded-full bg-gray-300 flex items-center justify-center text-2xl font-bold">${(
          d.name || ""
        )
          .split(" ")
          .map((s) => s[0])
          .slice(0, 2)
          .join("")}</div>
        <div class="ml-4">
          <h3 class="font-bold text-lg">${d.name || ""}</h3>
          <p class="text-sm opacity-75">${d.specialization || ""}</p>
        </div>
      </div>
      <div class="space-y-2 text-sm">
        <p><span class="font-medium">Experience:</span> ${
          d.experience || ""
        } years</p>
        <p><span class="font-medium">Consultation Fee:</span> ${formatCurrency(
          d.consultationFee
        )}</p>
        <p><span class="font-medium">License:</span> ${d.license || ""}</p>
      </div>
      <div class="mt-4 flex space-x-2">
        <button class="flex-1 btn-primary py-2 rounded-xl text-sm font-medium" onclick="viewDoctor('${
          d.id
        }')">View Profile</button>
        <button class="flex-1 border py-2 rounded-xl text-sm font-medium" onclick="openScheduleFromDoctor('${
          d.id
        }')">Schedule</button>
      </div>
    `;
      grid.appendChild(card);
    });
}

function openScheduleFromDoctor(doctorId) {
  openScheduleAppointmentModal();
  $id("appointmentDoctor").value = doctorId;
}

// ---------- Appointments ----------
function renderAppointments() {
  const tbody = $id("appointmentsTableBody");
  tbody.innerHTML = "";
  // show upcoming sorted
  appointments
    .slice()
    .sort(
      (a, b) =>
        new Date(a.appointment_datetime) - new Date(b.appointment_datetime)
    )
    .forEach((a) => {
      const patient = patients.find((p) => p.id === a.patientId) || {};
      const doctor = doctors.find((d) => d.id === a.doctorId) || {};
      const tr = document.createElement("tr");
      tr.innerHTML = `
      <td>${new Date(a.appointment_datetime).toLocaleString()}</td>
      <td class="font-medium">${patient.name || "Unknown"}</td>
      <td>${doctor.name || "Unknown"}</td>
      <td>${a.reason || ""}</td>
      <td>${a.status || ""}</td>
      <td>
        <button class="action-btn action-btn-view" onclick="viewAppointment('${
          a.id
        }')">View</button>
        <button class="action-btn action-btn-delete" onclick="cancelAppointment('${
          a.id
        }')">Cancel</button>
      </td>
    `;
      tbody.appendChild(tr);
    });

  // Update dashboard stats
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const todayCount = appointments.filter((a) => {
    const apptDate = new Date(a.appointment_datetime);
    return apptDate >= today && apptDate < tomorrow;
  }).length;

  const todayEl = $id("todayAppointments");
  if (todayEl) todayEl.textContent = todayCount;

  // Update recent appointments in dashboard
  renderRecentAppointments();
}

function renderRecentAppointments() {
  const container = $id("recentAppointments");
  if (!container) return;

  const recent = appointments
    .slice()
    .sort(
      (a, b) =>
        new Date(b.appointment_datetime) - new Date(a.appointment_datetime)
    )
    .slice(0, 5);

  container.innerHTML = "";
  if (recent.length === 0) {
    container.innerHTML =
      '<p class="text-sm opacity-75">No recent appointments</p>';
    return;
  }

  recent.forEach((a) => {
    const patient = patients.find((p) => p.id === a.patientId) || {};
    const doctor = doctors.find((d) => d.id === a.doctorId) || {};
    const div = document.createElement("div");
    div.className = "p-4 rounded-xl border theme-transition hover:shadow-md";
    div.innerHTML = `
      <div class="flex justify-between items-start mb-2">
        <div>
          <p class="font-semibold">${patient.name || "Unknown"}</p>
          <p class="text-sm opacity-75">Dr. ${doctor.name || "Unknown"}</p>
        </div>
        <span class="text-xs px-2 py-1 rounded-full ${
          a.status === "scheduled"
            ? "bg-blue-100 text-blue-800"
            : a.status === "completed"
            ? "bg-green-100 text-green-800"
            : a.status === "cancelled"
            ? "bg-red-100 text-red-800"
            : "bg-gray-100 text-gray-800"
        }">${a.status}</span>
      </div>
      <p class="text-sm opacity-75">${new Date(
        a.appointment_datetime
      ).toLocaleString()}</p>
      ${a.reason ? `<p class="text-sm mt-1">${a.reason}</p>` : ""}
    `;
    container.appendChild(div);
  });
}

function openScheduleAppointmentModal() {
  $id("appointmentForm").reset();
  $id("appointmentId").value = "";
  // populate patient & doctor selects
  populateSelects();
  openModal("appointmentModal");
}
function closeAppointmentModal() {
  closeModal("appointmentModal");
}

function saveAppointment(e) {
  e.preventDefault();
  const id = $id("appointmentId").value;
  const patientId = $id("appointmentPatient").value;
  const doctorId = $id("appointmentDoctor").value;
  const date = $id("appointmentDate").value;
  const time = $id("appointmentTime").value;
  if (!patientId || !doctorId || !date || !time) {
    alert("Please select patient, doctor, date and time");
    return;
  }
  const dateTime = new Date(date + "T" + time).toISOString();
  const data = {
    id: id || uid("a_"),
    patientId,
    doctorId,
    appointment_datetime: dateTime,
    reason: $id("appointmentReason").value.trim(),
    notes: $id("appointmentNotes").value.trim(),
    status: "scheduled",
    created_at: new Date().toISOString(),
  };
  if (id) {
    appointments = appointments.map((a) =>
      a.id === id ? { ...a, ...data } : a
    );
  } else {
    appointments.push(data);
  }
  persistAll();
  renderAppointments();
  closeAppointmentModal();
}

function viewAppointment(id) {
  const a = appointments.find((x) => x.id === id);
  if (!a) return alert("Appointment not found");
  const patient = patients.find((p) => p.id === a.patientId) || {};
  const doctor = doctors.find((d) => d.id === a.doctorId) || {};
  $id("viewAppointmentContent").innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div><strong>Date & Time:</strong><div>${new Date(
        a.appointment_datetime
      ).toLocaleString()}</div></div>
      <div><strong>Patient:</strong><div>${patient.name || ""} (${
    patient.phone || ""
  })</div></div>
      <div><strong>Doctor:</strong><div>${doctor.name || ""} (${
    doctor.specialization || ""
  })</div></div>
      <div class="md:col-span-2"><strong>Reason:</strong><div>${
        a.reason || ""
      }</div></div>
      <div class="md:col-span-2"><strong>Notes:</strong><div>${
        a.notes || ""
      }</div></div>
      <div><strong>Status:</strong><div>${a.status || ""}</div></div>
    </div>
  `;
  $id("viewAppointmentModal").dataset.current = id;
  openModal("viewAppointmentModal");
}
function closeViewAppointmentModal() {
  closeModal("viewAppointmentModal");
}
function cancelAppointment(id) {
  if (!confirm("Cancel this appointment?")) return;
  appointments = appointments.map((a) =>
    a.id === id ? { ...a, status: "cancelled" } : a
  );
  persistAll();
  renderAppointments();
}
function cancelAppointmentFromView() {
  const id = $id("viewAppointmentModal").dataset.current;
  cancelAppointment(id);
  closeViewAppointmentModal();
}

// Appointment Filters (date range & presets)
function filterAppointments() {
  const preset = $id("appointmentDateFilter")?.value || "";
  const status = $id("appointmentStatusFilter")?.value || "";
  const patientQ = ($id("appointmentPatientSearch")?.value || "").toLowerCase();
  const doctorQ = ($id("appointmentDoctorSearch")?.value || "").toLowerCase();

  // handle range UI
  if (preset === "range") $id("dateRangePicker").classList.remove("hidden");
  else $id("dateRangePicker").classList.add("hidden");

  let filtered = appointments.slice();
  const now = new Date();
  if (preset === "today") {
    filtered = filtered.filter((a) => {
      const d = new Date(a.appointment_datetime);
      return d.toDateString() === now.toDateString();
    });
  } else if (preset === "week") {
    const start = new Date();
    start.setDate(now.getDate() - now.getDay()); // sunday
    const end = new Date();
    end.setDate(start.getDate() + 7);
    filtered = filtered.filter(
      (a) =>
        new Date(a.appointment_datetime) >= start &&
        new Date(a.appointment_datetime) < end
    );
  } else if (preset === "15days") {
    const end = new Date();
    end.setDate(now.getDate() + 15);
    filtered = filtered.filter(
      (a) =>
        new Date(a.appointment_datetime) >= now &&
        new Date(a.appointment_datetime) <= end
    );
  } else if (preset === "month") {
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    filtered = filtered.filter(
      (a) =>
        new Date(a.appointment_datetime) >= start &&
        new Date(a.appointment_datetime) < end
    );
  } else if (preset === "range") {
    const from = $id("appointmentStartDate").value;
    const to = $id("appointmentEndDate").value;
    if (from && to) {
      const f = new Date(from);
      const t = new Date(to);
      t.setHours(23, 59, 59, 999);
      filtered = filtered.filter(
        (a) =>
          new Date(a.appointment_datetime) >= f &&
          new Date(a.appointment_datetime) <= t
      );
    }
  }

  if (status) filtered = filtered.filter((a) => a.status === status);
  if (patientQ)
    filtered = filtered.filter((a) =>
      (patients.find((p) => p.id === a.patientId)?.name || "")
        .toLowerCase()
        .includes(patientQ)
    );
  if (doctorQ)
    filtered = filtered.filter((a) =>
      (doctors.find((d) => d.id === a.doctorId)?.name || "")
        .toLowerCase()
        .includes(doctorQ)
    );

  // render filtered
  const tbody = $id("appointmentsTableBody");
  tbody.innerHTML = "";
  filtered
    .slice()
    .sort(
      (a, b) =>
        new Date(a.appointment_datetime) - new Date(b.appointment_datetime)
    )
    .forEach((a) => {
      const patient = patients.find((p) => p.id === a.patientId) || {};
      const doctor = doctors.find((d) => d.id === a.doctorId) || {};
      const tr = document.createElement("tr");
      tr.className = "hover:bg-opacity-50";
      tr.innerHTML = `
      <td class="px-6 py-4 text-sm">${new Date(
        a.appointment_datetime
      ).toLocaleString()}</td>
      <td class="px-6 py-4 text-sm font-medium">${
        patient.name || "Unknown"
      }</td>
      <td class="px-6 py-4 text-sm">${doctor.name || "Unknown"}</td>
      <td class="px-6 py-4 text-sm">${a.reason || ""}</td>
      <td class="px-6 py-4 text-sm">${a.status || ""}</td>
      <td class="px-6 py-4 text-sm">
        <button class="text-blue-600 hover:underline mr-3" onclick="viewAppointment('${
          a.id
        }')">View</button>
        <button class="text-red-600 hover:underline" onclick="cancelAppointment('${
          a.id
        }')">Cancel</button>
      </td>
    `;
      tbody.appendChild(tr);
    });
}

// ---------- Staff ----------
function renderStaff() {
  const grid = $id("staffGrid");
  if (!grid) return;
  grid.innerHTML = "";

  staff.forEach((s) => {
    const initials = s.name
      ? s.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)
      : "?";

    const statusColors = {
      active: "bg-green-100 text-green-800",
      inactive: "bg-red-100 text-red-800",
      on_leave: "bg-yellow-100 text-yellow-800",
    };
    const statusColor = statusColors[s.status] || "bg-gray-100 text-gray-800";

    const card = document.createElement("div");
    card.className =
      "card-bg rounded-2xl shadow-lg p-6 theme-transition hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300";
    card.innerHTML = `
      <div class="flex items-center mb-4">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-xl font-bold mr-4 shadow-md">
          ${initials}
        </div>
        <div class="flex-1">
          <h3 class="font-bold text-xl mb-1">${s.name || "N/A"}</h3>
          <p class="text-sm opacity-70">${s.role || "N/A"}</p>
        </div>
      </div>
      
      <div class="space-y-3 mb-4">
        <div class="flex items-center text-sm">
          <svg class="w-4 h-4 mr-2 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
          </svg>
          <span>${s.phone || "N/A"}</span>
        </div>
        <div class="flex items-center text-sm">
          <svg class="w-4 h-4 mr-2 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
          <span class="truncate">${s.email || "N/A"}</span>
        </div>
        <div class="flex items-center text-sm">
          <svg class="w-4 h-4 mr-2 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <span>₹${s.salary || 0}/month</span>
        </div>
      </div>
      
      <div class="flex items-center justify-between mb-4">
        <span class="px-3 py-1 rounded-full text-xs font-medium ${statusColor}">
          ${s.status ? s.status.replace("_", " ").toUpperCase() : "N/A"}
        </span>
      </div>
      
      <div class="flex space-x-2">
        <button onclick="editStaff('${
          s.id
        }')" class="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 font-medium shadow-md">
          Edit
        </button>
        <button onclick="deleteStaff('${
          s.id
        }')" class="flex-1 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 font-medium shadow-md">
          Delete
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openAddStaffModal() {
  $id("staffForm").reset();
  $id("staffId").value = "";
  $id("staffModalTitle").textContent = "Add New Staff";
  openModal("staffModal");
}
function closeStaffModal() {
  closeModal("staffModal");
}
function saveStaff(e) {
  e.preventDefault();
  const id = $id("staffId").value;
  const data = {
    id: id || uid("st_"),
    name: $id("staffName").value.trim(),
    email: $id("staffEmail").value.trim(),
    phone: $id("staffPhone").value.trim(),
    role: $id("staffRole").value,
    gender: $id("staffGender").value,
    qualification: $id("staffQualification").value.trim(),
    salary: Number($id("staffSalary").value) || 0,
    status: $id("staffStatus").value,
    working_days: $id("staffWorkingDays").value,
    shift_time: $id("staffShiftTime").value,
    address: $id("staffAddress").value.trim(),
  };
  if (!data.name || !data.email || !data.role) {
    alert("Name, Email and Role required");
    return;
  }
  if (id) {
    staff = staff.map((s) => (s.id === id ? { ...s, ...data } : s));
  } else {
    staff.push(data);
  }
  persistAll();
  renderStaff();
  closeStaffModal();
}
function editStaff(id) {
  const s = staff.find((x) => x.id === id);
  if (!s) return;
  $id("staffId").value = s.id;
  $id("staffName").value = s.name || "";
  $id("staffEmail").value = s.email || "";
  $id("staffPhone").value = s.phone || "";
  $id("staffRole").value = s.role || "";
  $id("staffGender").value = s.gender || "";
  $id("staffQualification").value = s.qualification || "";
  $id("staffSalary").value = s.salary || "";
  $id("staffStatus").value = s.status || "active";
  $id("staffWorkingDays").value = s.working_days || "";
  $id("staffShiftTime").value = s.shift_time || "";
  $id("staffAddress").value = s.address || "";
  $id("staffModalTitle").textContent = "Edit Staff";
  openModal("staffModal");
}
function deleteStaff(id) {
  if (!confirm("Delete staff member?")) return;
  staff = staff.filter((s) => s.id !== id);
  persistAll();
  renderStaff();
}
function filterStaff() {
  const name = ($id("staffNameSearch")?.value || "").toLowerCase();
  const role = $id("staffRoleFilter")?.value || "";
  const status = $id("staffStatusFilter")?.value || "";
  const tbody = $id("staffTableBody");
  tbody.innerHTML = "";
  staff
    .filter((s) => {
      if (name && !(s.name || "").toLowerCase().includes(name)) return false;
      if (role && s.role !== role) return false;
      if (status && s.status !== status) return false;
      return true;
    })
    .forEach((s) => {
      const tr = document.createElement("tr");
      tr.className = "hover:bg-opacity-50";
      tr.innerHTML = `<td class="px-6 py-4 text-sm font-medium">${
        s.name || ""
      }</td><td class="px-6 py-4 text-sm">${
        s.role || ""
      }</td><td class="px-6 py-4 text-sm">${
        s.phone || ""
      }</td><td class="px-6 py-4 text-sm">${
        s.email || ""
      }</td><td class="px-6 py-4 text-sm">${
        s.status || ""
      }</td><td class="px-6 py-4 text-sm"><button class="text-blue-600 hover:underline mr-3" onclick="editStaff('${
        s.id
      }')">Edit</button><button class="text-red-600 hover:underline" onclick="deleteStaff('${
        s.id
      }')">Delete</button></td>`;
      tbody.appendChild(tr);
    });
}

// ---------- Services ----------
function renderServices() {
  const grid = $id("servicesGrid");
  grid.innerHTML = "";
  services.forEach((s) => {
    const card = document.createElement("div");
    card.className = "card-bg rounded-2xl shadow-lg p-6 theme-transition";
    card.innerHTML = `<div class="flex justify-between items-start mb-4"><div><h3 class="font-bold text-lg">${
      s.name || ""
    }</h3><span class="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 mt-1 inline-block">${
      s.type || ""
    }</span></div><p class="text-2xl font-bold">${formatCurrency(
      s.fees
    )}</p></div><p class="text-sm opacity-75 mb-4">${
      s.description || ""
    }</p><div class="flex space-x-2"><button class="flex-1 btn-primary py-2 rounded-xl text-sm font-medium" onclick="editService('${
      s.id
    }')">Edit</button><button class="flex-1 border py-2 rounded-xl text-sm font-medium" onclick="deleteService('${
      s.id
    }')">Delete</button></div>`;
    grid.appendChild(card);
  });
}

function openAddServiceModal() {
  $id("serviceForm").reset();
  $id("serviceId").value = "";
  $id("serviceModalTitle").textContent = "Add New Service";
  openModal("serviceModal");
}
function closeServiceModal() {
  closeModal("serviceModal");
}
function saveService(e) {
  e.preventDefault();
  const id = $id("serviceId").value;
  const data = {
    id: id || uid("sv_"),
    name: $id("serviceName").value.trim(),
    type: $id("serviceType").value,
    description: $id("serviceDescription").value.trim(),
    fees: Number($id("serviceFees").value) || 0,
  };
  if (!data.name) {
    alert("Service name required");
    return;
  }
  if (id) {
    services = services.map((s) => (s.id === id ? { ...s, ...data } : s));
  } else {
    services.push(data);
  }
  persistAll();
  renderServices();
  closeServiceModal();
}
function editService(id) {
  const s = services.find((x) => x.id === id);
  if (!s) return;
  $id("serviceId").value = s.id;
  $id("serviceName").value = s.name || "";
  $id("serviceType").value = s.type || "";
  $id("serviceDescription").value = s.description || "";
  $id("serviceFees").value = s.fees || "";
  $id("serviceModalTitle").textContent = "Edit Service";
  openModal("serviceModal");
}
function deleteService(id) {
  if (!confirm("Delete this service?")) return;
  services = services.filter((s) => s.id !== id);
  persistAll();
  renderServices();
}
function filterServices() {
  const name = ($id("serviceNameSearch")?.value || "").toLowerCase();
  const type = $id("serviceTypeFilter")?.value || "";
  const sort = $id("serviceSortBy")?.value || "name";
  let list = services.slice();
  if (name)
    list = list.filter((s) => (s.name || "").toLowerCase().includes(name));
  if (type) list = list.filter((s) => s.type === type);
  if (sort === "price_low") list.sort((a, b) => a.fees - b.fees);
  if (sort === "price_high") list.sort((a, b) => b.fees - a.fees);
  if (sort === "name")
    list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  const grid = $id("servicesGrid");
  grid.innerHTML = "";
  list.forEach((s) => {
    const card = document.createElement("div");
    card.className = "card-bg rounded-2xl shadow-lg p-6 theme-transition";
    card.innerHTML = `<div class="flex justify-between items-start mb-4"><div><h3 class="font-bold text-lg">${
      s.name || ""
    }</h3><span class="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 mt-1 inline-block">${
      s.type || ""
    }</span></div><p class="text-2xl font-bold">${formatCurrency(
      s.fees
    )}</p></div><p class="text-sm opacity-75 mb-4">${
      s.description || ""
    }</p><div class="flex space-x-2"><button class="flex-1 btn-primary py-2 rounded-xl text-sm font-medium" onclick="editService('${
      s.id
    }')">Edit</button><button class="flex-1 border py-2 rounded-xl text-sm font-medium" onclick="deleteService('${
      s.id
    }')">Delete</button></div>`;
    grid.appendChild(card);
  });
}

// ---------- Invoices (basic) ----------
function renderInvoices() {
  const tbody = $id("invoicesTableBody");
  tbody.innerHTML = "";
  invoices.forEach((inv) => {
    const patient = patients.find((p) => p.id === inv.patientId) || {};
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="font-medium">${inv.id}</td>
      <td>${patient.name || ""}</td>
      <td>${inv.issue_date || ""}</td>
      <td>${inv.due_date || ""}</td>
      <td class="font-medium">${formatCurrency(inv.total_amount)}</td>
      <td><span class="px-2 py-1 rounded-full text-xs ${
        inv.status === "paid"
          ? "bg-green-100 text-green-800"
          : inv.status === "pending"
          ? "bg-orange-100 text-orange-800"
          : inv.status === "overdue"
          ? "bg-red-100 text-red-800"
          : "bg-gray-100 text-gray-800"
      }">${inv.status || ""}</span></td>
      <td>
        <button class="action-btn action-btn-view" onclick="viewInvoice('${
          inv.id
        }')">View</button>
        <button class="action-btn action-btn-edit" onclick="markInvoiceAsPaid('${
          inv.id
        }')">Pay</button>
        <button class="action-btn action-btn-view" onclick="printInvoice('${
          inv.id
        }')">Print</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openCreateInvoiceModal() {
  $id("invoiceForm").reset();
  $id("invoiceItems").innerHTML = "";
  $id("invoiceTotalAmount").textContent = formatCurrency(0);
  populateSelects();
  openModal("invoiceModal");
}
function closeInvoiceModal() {
  closeModal("invoiceModal");
}
function addInvoiceItem(item) {
  const container = $id("invoiceItems");
  const itemId = uid("ii_");
  const el = document.createElement("div");
  el.className = "grid grid-cols-3 gap-3 items-end";
  el.dataset.id = itemId;
  el.innerHTML = `<select class="px-3 py-2 rounded-xl border" data-field="service">${services
    .map(
      (s) =>
        `<option value="${s.id}">${s.name} - ${formatCurrency(s.fees)}</option>`
    )
    .join(
      ""
    )}</select><input type="number" step="1" min="1" value="1" class="px-3 py-2 rounded-xl border" data-field="qty"/><input type="number" step="0.01" value="0" class="px-3 py-2 rounded-xl border" data-field="price"/> <div class="col-span-3 flex justify-end space-x-2 mt-2"><button type="button" class="px-4 py-2 rounded-xl border" onclick="removeInvoiceItem('${itemId}')">Remove</button></div>`;
  container.appendChild(el); // set default price when service changes
  const sel = el.querySelector("[data-field=service]");
  const priceInput = el.querySelector("[data-field=price]");
  sel.addEventListener("change", () => {
    const s = services.find((x) => x.id === sel.value);
    priceInput.value = s ? s.fees : 0;
    calculateInvoiceTotal();
  });
  priceInput.value =
    item?.price ?? (services.find((s) => s.id === sel.value)?.fees || 0);
  el.querySelector("[data-field=qty]").addEventListener(
    "input",
    calculateInvoiceTotal
  );
  priceInput.addEventListener("input", calculateInvoiceTotal);
  calculateInvoiceTotal();
}
function removeInvoiceItem(id) {
  const container = $id("invoiceItems");
  const el = container.querySelector(`[data-id="${id}"]`);
  if (el) el.remove();
  calculateInvoiceTotal();
}
function calculateInvoiceTotal() {
  let total = 0;
  $id("invoiceItems")
    .querySelectorAll("[data-id]")
    .forEach((node) => {
      const qty = Number(node.querySelector("[data-field=qty]").value) || 1;
      const price = Number(node.querySelector("[data-field=price]").value) || 0;
      total += qty * price;
    });
  $id("invoiceTotalAmount").textContent = formatCurrency(total);
}
function saveInvoice(e) {
  e.preventDefault();
  const patientId = $id("invoicePatient").value;
  if (!patientId) {
    alert("Select a patient");
    return;
  }
  const items = [];
  $id("invoiceItems")
    .querySelectorAll("[data-id]")
    .forEach((node) => {
      const sid = node.querySelector("[data-field=service]").value;
      const qty = Number(node.querySelector("[data-field=qty]").value) || 1;
      const price = Number(node.querySelector("[data-field=price]").value) || 0;
      items.push({
        service_id: sid,
        quantity: qty,
        unit_price: price,
        total_price: qty * price,
      });
    });
  const total = items.reduce((s, i) => s + i.total_price, 0);
  const inv = {
    id: uid("inv_"),
    appointment_id: $id("invoiceAppointment").value || null,
    patientId,
    issue_date:
      $id("invoiceIssueDate").value || new Date().toISOString().slice(0, 10),
    due_date: $id("invoiceDueDate").value || null,
    total_amount: total,
    status: "pending",
    items,
    created_at: new Date().toISOString(),
  };
  invoices.push(inv);
  persistAll();
  renderInvoices();
  closeInvoiceModal();
}
function viewInvoice(id) {
  const inv = invoices.find((i) => i.id === id);
  if (!inv) return;
  const patient = patients.find((p) => p.id === inv.patientId) || {};
  let html = `<div><strong>Invoice ID:</strong><div>${
    inv.id
  }</div></div><div><strong>Patient:</strong><div>${
    patient.name || ""
  }</div></div><div><strong>Issue Date:</strong><div>${
    inv.issue_date || ""
  }</div></div><div><strong>Due Date:</strong><div>${
    inv.due_date || ""
  }</div></div><div><strong>Status:</strong><div>${
    inv.status || ""
  }</div></div><div class="mt-4"><strong>Items:</strong><div>`;
  inv.items.forEach((it) => {
    const s = services.find((x) => x.id === it.service_id) || {};
    html += `<div class="flex justify-between"><div>${s.name || ""} x ${
      it.quantity
    }</div><div>${formatCurrency(it.total_price)}</div></div>`;
  });
  html += `</div></div><div class="mt-4 flex justify-between text-xl font-bold"><div>Total:</div><div>${formatCurrency(
    inv.total_amount
  )}</div></div>`;
  $id("viewInvoiceContent").innerHTML = html;
  $id("viewInvoiceModal").dataset.current = id;
  openModal("viewInvoiceModal");
}
function closeViewInvoiceModal() {
  closeModal("viewInvoiceModal");
}
function printInvoice(id) {
  const inv = invoices.find((i) => i.id === id);
  if (!inv) {
    window.print();
    return;
  }
  const patient = patients.find((p) => p.id === inv.patientId) || {};
  const wnd = window.open("", "_blank");
  wnd.document.write("<html><head><title>Invoice</title></head><body>");
  wnd.document.write(
    `<h2>Invoice ${inv.id}</h2><p>Patient: ${
      patient.name || ""
    }</p><p>Issue Date: ${inv.issue_date || ""}</p>`
  );
  inv.items.forEach((it) => {
    const s = services.find((x) => x.id === it.service_id) || {};
    wnd.document.write(
      `<div>${s.name || ""} x ${it.quantity} - ${formatCurrency(
        it.total_price
      )}</div>`
    );
  });
  wnd.document.write(`<h3>Total: ${formatCurrency(inv.total_amount)}</h3>`);
  wnd.document.write("</body></html>");
  wnd.document.close();
  wnd.print();
}
function markInvoiceAsPaid(id) {
  const inv = invoices.find((i) => i.id === id);
  if (!inv) return;
  inv.status = "paid";
  persistAll();
  renderInvoices();
}

// ---------- Helpers: populate selects and initial render ----------
function populateSelects() {
  const patientSel = $id("appointmentPatient");
  const doctorSel = $id("appointmentDoctor");
  const invoicePatient = $id("invoicePatient");
  const invoiceAppointment = $id("invoiceAppointment");
  [patientSel, invoicePatient].forEach((sel) => {
    if (!sel) return;
    sel.innerHTML = '<option value="">Select Patient</option>';
    patients.forEach((p) =>
      sel.insertAdjacentHTML(
        "beforeend",
        `<option value="${p.id}">${p.name} (${p.mrNumber || ""})</option>`
      )
    );
  });
  if (doctorSel) {
    doctorSel.innerHTML = '<option value="">Select Doctor</option>';
    doctors.forEach((d) =>
      doctorSel.insertAdjacentHTML(
        "beforeend",
        `<option value="${d.id}">${d.name} (${d.specialization || ""})</option>`
      )
    );
  }
  if (invoiceAppointment) {
    invoiceAppointment.innerHTML =
      '<option value="">Select Appointment</option>';
    appointments.forEach((a) => {
      const p = patients.find((x) => x.id === a.patientId) || {};
      invoiceAppointment.insertAdjacentHTML(
        "beforeend",
        `<option value="${a.id}">${p.name || "Unknown"} - ${new Date(
          a.appointment_datetime
        ).toLocaleString()}</option>`
      );
    });
  }
}

// ---------- Init: wire events and render ----------
function initApp() {
  // Load saved preferences
  const savedTheme = localStorage.getItem("theme") || "ocean-blue";
  const savedFont = localStorage.getItem("font") || "Inter";
  const savedMode = localStorage.getItem("mode") || "light";

  // Populate theme selector based on mode
  populateThemeSelector(savedMode);

  // Set initial values
  const themeSelector = $id("themeSelector");
  const fontSelector = $id("fontSelector");
  // Align theme with current mode if needed
  let effectiveTheme = savedTheme;
  if (savedMode === "dark" && themes[savedTheme] && !themes[savedTheme].dark) {
    effectiveTheme = themes[savedTheme].darkVersion || effectiveTheme;
  } else if (
    savedMode === "light" &&
    themes[savedTheme] &&
    themes[savedTheme].dark
  ) {
    effectiveTheme = themes[savedTheme].lightVersion || "ocean-blue";
  }
  if (themeSelector) themeSelector.value = effectiveTheme;
  if (fontSelector) fontSelector.value = savedFont;

  // Update mode toggle icon
  updateModeToggle(savedMode);

  // Apply saved preferences
  applyTheme(effectiveTheme);
  applyFont(savedFont);
  if (effectiveTheme !== savedTheme) {
    localStorage.setItem("theme", effectiveTheme);
  }

  // Add event listeners for theme and font
  if (themeSelector) {
    themeSelector.addEventListener("change", function (e) {
      const theme = e.target.value;
      applyTheme(theme);
      localStorage.setItem("theme", theme);
    });
  }

  if (fontSelector) {
    fontSelector.addEventListener("change", function (e) {
      const font = e.target.value;
      applyFont(font);
      localStorage.setItem("font", font);
    });
  }

  // Mode toggle event listener
  const modeToggle = $id("modeToggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", function () {
      const currentMode = localStorage.getItem("mode") || "light";
      const newMode = currentMode === "light" ? "dark" : "light";
      const currentTheme = themeSelector ? themeSelector.value : "";

      localStorage.setItem("mode", newMode);
      updateModeToggle(newMode);
      populateThemeSelector(newMode);

      // Try to switch to the corresponding dark/light version of current theme
      let newTheme;
      if (currentTheme && themes[currentTheme]) {
        if (newMode === "dark" && themes[currentTheme].darkVersion) {
          newTheme = themes[currentTheme].darkVersion;
        } else if (newMode === "light" && themes[currentTheme].lightVersion) {
          newTheme = themes[currentTheme].lightVersion;
        }
      }

      // If no corresponding theme found, use first theme of new mode
      if (!newTheme || !themes[newTheme]) {
        newTheme = themeSelector
          ? themeSelector.options[0].value
          : "ocean-blue";
      }

      if (themeSelector) themeSelector.value = newTheme;
      applyTheme(newTheme);
      localStorage.setItem("theme", newTheme);
    });
  }

  // Render all sections
  renderPatients();
  renderDoctors();
  renderAppointments();
  renderStaff();
  renderServices();
  renderInvoices();
  populateSelects();

  // Show dashboard by default
  showPage("dashboard");
  // wire various add item button for invoice
  const addItemBtn = $id("invoiceItemsAdd"); // not used (we have inline button)
  // wire appointment preset change
  const apFilter = $id("appointmentDateFilter");
  if (apFilter) apFilter.addEventListener("change", filterAppointments);
  // wire date inputs
  const apStart = $id("appointmentStartDate");
  if (apStart) apStart.addEventListener("change", filterAppointments);
  const apEnd = $id("appointmentEndDate");
  if (apEnd) apEnd.addEventListener("change", filterAppointments);

  // make sure modals close on background click
  qa(".modal").forEach((m) =>
    m.addEventListener("click", (ev) => {
      if (ev.target === m) m.classList.remove("active");
    })
  );

  // wire dynamic invoice add item button (exists in HTML)
  const invoiceAddBtn = qa("button").find(
    (b) => b.textContent && b.textContent.trim() === "+ Add Item"
  );
  if (invoiceAddBtn)
    invoiceAddBtn.addEventListener("click", () => addInvoiceItem());
}

// helper to find button by text (small util)
qa = function (sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
};

// Expose needed functions to global for inline onclick handlers in HTML
window.showPage = showPage;
window.openAddPatientModal = openAddPatientModal;
window.closePatientModal = closePatientModal;
window.savePatient = savePatient;
window.viewPatient = viewPatient;
window.closeViewPatientModal = closeViewPatientModal;
window.editPatientFromView = editPatientFromView;
window.editPatient = editPatient;
window.deletePatient = deletePatient;
window.filterPatients = filterPatients;

window.openAddDoctorModal = openAddDoctorModal;
window.closeDoctorModal = closeDoctorModal;
window.saveDoctor = saveDoctor;
window.viewDoctor = viewDoctor;
window.closeViewDoctorModal = closeViewDoctorModal;
window.editDoctorFromView = editDoctorFromView;
window.deleteDoctorFromView = deleteDoctorFromView;
window.editDoctor = editDoctor;
window.filterDoctors = filterDoctors;
window.openScheduleFromDoctor = openScheduleFromDoctor;

window.openScheduleAppointmentModal = openScheduleAppointmentModal;
window.closeAppointmentModal = closeAppointmentModal;
window.saveAppointment = saveAppointment;
window.viewAppointment = viewAppointment;
window.closeViewAppointmentModal = closeViewAppointmentModal;
window.cancelAppointment = cancelAppointment;
window.filterAppointments = filterAppointments;
window.openScheduleFromDoctor = openScheduleFromDoctor;

window.openAddStaffModal = openAddStaffModal;
window.closeStaffModal = closeStaffModal;
window.saveStaff = saveStaff;
window.editStaff = editStaff;
window.deleteStaff = deleteStaff;
window.filterStaff = filterStaff;

window.openAddServiceModal = openAddServiceModal;
window.closeServiceModal = closeServiceModal;
window.saveService = saveService;
window.editService = editService;
window.deleteService = deleteService;
window.filterServices = filterServices;

window.openCreateInvoiceModal = openCreateInvoiceModal;
window.closeInvoiceModal = closeInvoiceModal;
window.addInvoiceItem = addInvoiceItem;
window.removeInvoiceItem = removeInvoiceItem;
window.saveInvoice = saveInvoice;
window.viewInvoice = viewInvoice;
window.closeViewInvoiceModal = closeViewInvoiceModal;
window.printInvoice = printInvoice;
window.markInvoiceAsPaid = markInvoiceAsPaid;

// ---------- Analytics Functions ----------
function renderAnalytics() {
  // Calculate totals
  const totalRev = invoices.reduce((sum, inv) => {
    if (inv.status === "paid") return sum + (inv.total_amount || 0);
    return sum;
  }, 0);

  const pending = invoices.filter((inv) => inv.status === "pending").length;
  const paid = invoices.filter((inv) => inv.status === "paid").length;
  const overdue = invoices.filter((inv) => inv.status === "overdue").length;
  const overdueAmt = invoices.reduce((sum, inv) => {
    if (inv.status === "overdue") return sum + (inv.total_amount || 0);
    return sum;
  }, 0);

  // Update stat cards
  if ($id("totalRevenue"))
    $id("totalRevenue").textContent = formatCurrency(totalRev);
  if ($id("pendingInvoices")) $id("pendingInvoices").textContent = pending;
  if ($id("paidInvoices")) $id("paidInvoices").textContent = paid;
  if ($id("overdueAmount"))
    $id("overdueAmount").textContent = formatCurrency(overdueAmt);

  // Invoice statistics
  const total = invoices.length;
  if ($id("statTotalInvoices")) $id("statTotalInvoices").textContent = total;
  if ($id("statPaidPercent"))
    $id("statPaidPercent").textContent =
      total > 0 ? ((paid / total) * 100).toFixed(1) + "%" : "0%";
  if ($id("statPendingPercent"))
    $id("statPendingPercent").textContent =
      total > 0 ? ((pending / total) * 100).toFixed(1) + "%" : "0%";
  if ($id("statOverduePercent"))
    $id("statOverduePercent").textContent =
      total > 0 ? ((overdue / total) * 100).toFixed(1) + "%" : "0%";

  // Patient statistics
  if ($id("statTotalPatients"))
    $id("statTotalPatients").textContent = patients.length;

  // New patients this month
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const newPatientsCount = patients.filter((p) => {
    // Since we don't have creation date, just show total for now
    return true; // In real app, check creation date
  }).length;
  if ($id("statNewPatients"))
    $id("statNewPatients").textContent = Math.floor(patients.length * 0.2); // Mock: 20% are new

  // Average visits per patient
  const avgVisits =
    patients.length > 0
      ? (appointments.length / patients.length).toFixed(1)
      : 0;
  if ($id("statAvgVisits")) $id("statAvgVisits").textContent = avgVisits;

  // Service revenue breakdown
  const serviceRevenue = {};
  invoices.forEach((inv) => {
    if (inv.items && inv.status === "paid") {
      inv.items.forEach((item) => {
        const svc = services.find((s) => s.id === item.service_id);
        if (svc) {
          if (!serviceRevenue[svc.id]) {
            serviceRevenue[svc.id] = {
              name: svc.name,
              count: 0,
              revenue: 0,
              prices: [],
            };
          }
          serviceRevenue[svc.id].count += item.quantity || 1;
          serviceRevenue[svc.id].revenue += item.total_price || 0;
          serviceRevenue[svc.id].prices.push(item.unit_price || 0);
        }
      });
    }
  });

  // Render Service Revenue Table with Growth
  const tbody = $id("serviceRevenueTableBody");
  if (tbody) {
    tbody.innerHTML = "";
    const sortedServices = Object.values(serviceRevenue).sort(
      (a, b) => b.revenue - a.revenue
    );
    sortedServices.forEach((svc, idx) => {
      const avgPrice =
        svc.prices.length > 0
          ? svc.prices.reduce((a, b) => a + b, 0) / svc.prices.length
          : 0;
      const growth = (Math.random() * 30 - 5).toFixed(1); // Mock growth percentage
      const growthColor =
        parseFloat(growth) >= 0 ? "text-green-600" : "text-red-600";
      const growthIcon = parseFloat(growth) >= 0 ? "↗" : "↘";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${svc.name}</td>
        <td>${svc.count}</td>
        <td>${formatCurrency(svc.revenue)}</td>
        <td>${formatCurrency(avgPrice)}</td>
        <td class="${growthColor} font-semibold">${growthIcon} ${Math.abs(
        growth
      )}%</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Top Services by Revenue
  const topServicesContainer = $id("topServicesContainer");
  if (topServicesContainer && Object.keys(serviceRevenue).length > 0) {
    const topServices = Object.values(serviceRevenue)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    topServicesContainer.innerHTML = `
      <h3 class="text-lg font-bold mb-4 flex items-center">
        <svg class="w-5 h-5 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
        Top Performing Services
      </h3>
      <div class="space-y-3">
        ${topServices
          .map(
            (svc, idx) => `
          <div class="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg hover:shadow-md transition-all">
            <div class="flex items-center">
              <div class="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm mr-3">
                ${idx + 1}
              </div>
              <div>
                <p class="font-semibold">${svc.name}</p>
                <p class="text-xs opacity-70">${svc.count} bookings</p>
              </div>
            </div>
            <div class="text-right">
              <p class="font-bold text-green-600">${formatCurrency(
                svc.revenue
              )}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // Top Patients by Spending (Clickable)
  const patientSpending = {};
  invoices.forEach((inv) => {
    if (inv.patient_id && inv.status === "paid") {
      if (!patientSpending[inv.patient_id]) {
        patientSpending[inv.patient_id] = 0;
      }
      patientSpending[inv.patient_id] += inv.total_amount || 0;
    }
  });

  const topPatientsContainer = $id("topPatientsContainer");
  if (topPatientsContainer && Object.keys(patientSpending).length > 0) {
    const topPatients = Object.entries(patientSpending)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([patientId, spending]) => {
        const patient = patients.find((p) => p.id === patientId);
        return { patient, spending, id: patientId };
      })
      .filter((item) => item.patient);

    topPatientsContainer.innerHTML = `
      <h3 class="text-lg font-bold mb-4 flex items-center">
        <svg class="w-5 h-5 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
        </svg>
        High-Value Patients
      </h3>
      <div class="space-y-3">
        ${topPatients
          .map(
            (item, idx) => `
          <div onclick="viewPatientFromAnalytics('${
            item.id
          }')" class="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-1">
            <div class="flex items-center">
              <div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm mr-3">
                ${idx + 1}
              </div>
              <div>
                <p class="font-semibold">${item.patient.name}</p>
                <p class="text-xs opacity-70">${
                  item.patient.phone || "No phone"
                }</p>
              </div>
            </div>
            <div class="text-right">
              <p class="font-bold text-green-600">${formatCurrency(
                item.spending
              )}</p>
              <p class="text-xs opacity-70">Total spent</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }
}

// View patient from analytics
function viewPatientFromAnalytics(patientId) {
  showPage("patients");
  // Scroll to and highlight the patient
  setTimeout(() => {
    const patientCard = document.querySelector(
      `[data-patient-id="${patientId}"]`
    );
    if (patientCard) {
      patientCard.scrollIntoView({ behavior: "smooth", block: "center" });
      patientCard.classList.add("ring-4", "ring-blue-500", "ring-opacity-50");
      setTimeout(() => {
        patientCard.classList.remove(
          "ring-4",
          "ring-blue-500",
          "ring-opacity-50"
        );
      }, 3000);
    }
  }, 100);
}

// Filter analytics by category
function filterAnalytics(category) {
  // This function can be expanded to filter the displayed data
  console.log("Filtering analytics by:", category);
  // For now, just scroll to relevant section
  if (category === "revenue") {
    document
      .querySelector("#serviceRevenueTableBody")
      ?.parentElement?.scrollIntoView({ behavior: "smooth" });
  }
}

// ---------- Settings Functions ----------
function saveProfile(e) {
  e.preventDefault();
  const profile = {
    name: $id("profileName").value,
    email: $id("profileEmail").value,
    phone: $id("profilePhone").value,
    role: $id("profileRole").value,
    bio: $id("profileBio").value,
  };
  localStorage.setItem("cms_profile", JSON.stringify(profile));
  alert("Profile saved successfully!");
}

function saveClinicInfo(e) {
  e.preventDefault();
  const clinic = {
    name: $id("clinicName").value,
    phone: $id("clinicPhone").value,
    email: $id("clinicEmail").value,
    website: $id("clinicWebsite").value,
    address: $id("clinicAddress").value,
  };
  localStorage.setItem("cms_clinic", JSON.stringify(clinic));
  alert("Clinic information saved successfully!");
}

function loadSettings() {
  // Load profile
  const profile = ls.get("cms_profile", {});
  if (profile.name) $id("profileName").value = profile.name;
  if (profile.email) $id("profileEmail").value = profile.email;
  if (profile.phone) $id("profilePhone").value = profile.phone;
  if (profile.role) $id("profileRole").value = profile.role;
  if (profile.bio) $id("profileBio").value = profile.bio;

  // Load clinic info
  const clinic = ls.get("cms_clinic", {});
  if (clinic.name) $id("clinicName").value = clinic.name;
  if (clinic.phone) $id("clinicPhone").value = clinic.phone;
  if (clinic.email) $id("clinicEmail").value = clinic.email;
  if (clinic.website) $id("clinicWebsite").value = clinic.website;
  if (clinic.address) $id("clinicAddress").value = clinic.address;
}

function exportData() {
  const data = {
    patients,
    doctors,
    staff,
    services,
    appointments,
    invoices,
    exportDate: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `clinic-data-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  alert("Data exported successfully!");
}

function importData() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (confirm("This will replace all existing data. Continue?")) {
          if (data.patients) patients = data.patients;
          if (data.doctors) doctors = data.doctors;
          if (data.staff) staff = data.staff;
          if (data.services) services = data.services;
          if (data.appointments) appointments = data.appointments;
          if (data.invoices) invoices = data.invoices;
          persistAll();
          renderPatients();
          renderDoctors();
          renderAppointments();
          renderStaff();
          renderServices();
          renderInvoices();
          alert("Data imported successfully!");
        }
      } catch (err) {
        alert("Error importing data: " + err.message);
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

// ---------- Update render functions to use modern action buttons ----------
function renderPatientsModern() {
  const tbody = $id("patientsTableBody");
  tbody.innerHTML = "";
  patients.forEach((pt) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${pt.mrNumber || ""}</td>
      <td class="font-medium">${pt.name || ""}</td>
      <td>${pt.gender || ""}</td>
      <td>${pt.phone || ""}</td>
      <td>${pt.bloodGroup || ""}</td>
      <td>${pt.city || ""}</td>
      <td>
        <button class="action-btn action-btn-view" onclick="viewPatient('${
          pt.id
        }')">View</button>
        <button class="action-btn action-btn-edit" onclick="editPatient('${
          pt.id
        }')">Edit</button>
        <button class="action-btn action-btn-delete" onclick="deletePatient('${
          pt.id
        }')">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  $id("totalPatients").textContent = patients.length;
}

// Expose new functions
window.saveProfile = saveProfile;
window.saveClinicInfo = saveClinicInfo;
window.exportData = exportData;
window.importData = importData;
window.renderAnalytics = renderAnalytics;

// Kick off
document.addEventListener("DOMContentLoaded", () => {
  try {
    initApp();
  } catch (e) {
    console.error(e);
  }
});
