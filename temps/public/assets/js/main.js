/* Main bundle orchestrating layout interactions and page-level bootstrapping. */

import { initBarba } from "./barba.js";

const body = document.body;
const sidebar = document.querySelector("#sidebar");
const sidebarToggleBtn = document.querySelector("#sidebarToggle");
const sidebarOverlay = document.querySelector(".sidebar-overlay");
const profileDropdownBtn = document.querySelector("#profileDropdownBtn");
const profileDropdown = document.querySelector("#profileDropdown");
const globalSearchForm = document.querySelector("#globalSearchForm");
const globalSearchInput = document.querySelector("#globalSearchInput");

function toggleSidebar(forceState) {
  const isOpen =
    typeof forceState === "boolean"
      ? forceState
      : !body.classList.contains("sidebar-open");
  body.classList.toggle("sidebar-open", isOpen);
  sidebar?.classList.toggle("-translate-x-full", !isOpen);
  sidebarOverlay?.classList.toggle("active", isOpen);
}

function closeDropdowns(event) {
  if (!profileDropdownBtn?.contains(event.target)) {
    profileDropdown?.classList.add("hidden");
  }
}

function initSidebar() {
  sidebarToggleBtn?.addEventListener("click", () => toggleSidebar());
  sidebarOverlay?.addEventListener("click", () => toggleSidebar(false));

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar(true);
    } else {
      toggleSidebar(false);
    }
  });

  if (window.innerWidth < 1024) {
    toggleSidebar(false);
  } else {
    toggleSidebar(true);
  }
}

function initDropdowns() {
  profileDropdownBtn?.addEventListener("click", () => {
    profileDropdown?.classList.toggle("hidden");
  });

  document.addEventListener("click", closeDropdowns);
}

function initSearch() {
  if (!globalSearchForm) return;

  globalSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = globalSearchInput?.value.trim();
    if (!query) return;

    const searchEvent = new CustomEvent("global-search", { detail: { query } });
    window.dispatchEvent(searchEvent);
  });
}

async function initPageModule() {
  const page = body.dataset.page;
  if (!page) return;

  try {
    switch (page) {
      case "dashboard": {
        const module = await import("./pages/dashboard.js");
        module.initDashboard();
        break;
      }
      case "patients-list": {
        const module = await import("./pages/patients.js");
        module.initPatients();
        break;
      }
      case "patient-detail": {
        const module = await import("./pages/patient-detail.js");
        module.initPatientDetail();
        break;
      }
      case "appointments": {
        const module = await import("./pages/appointments.js");
        module.initAppointments();
        break;
      }
      case "prescriptions": {
        const module = await import("./pages/prescriptions.js");
        module.initPrescriptions();
        break;
      }
      case "prescription-detail": {
        const module = await import("./pages/prescription-detail.js");
        module.initPrescriptionDetail();
        break;
      }
      case "lab-orders": {
        const module = await import("./pages/lab-orders.js");
        module.initLabOrders();
        break;
      }
      case "lab-order-detail": {
        const module = await import("./pages/lab-order-detail.js");
        module.initLabOrderDetail();
        break;
      }
      case "operations": {
        const module = await import("./pages/operations.js");
        module.initOperations();
        break;
      }
      case "operation-detail": {
        const module = await import("./pages/operation-detail.js");
        module.initOperationDetail();
        break;
      }
      case "billing": {
        const module = await import("./pages/billing.js");
        module.initBilling();
        break;
      }
      case "invoice-detail": {
        const module = await import("./pages/invoice-detail.js");
        module.initInvoiceDetail();
        break;
      }
      case "reports": {
        const module = await import("./pages/reports.js");
        module.initReports();
        break;
      }
      case "settings": {
        const module = await import("./pages/settings.js");
        module.initSettings();
        break;
      }
      default:
        console.warn(`No module loader found for page: ${page}`);
    }
  } catch (error) {
    console.error("Error loading page module:", error);
  }
}

function initThemeToggle() {
  const themeToggleBtn = document.querySelector("#themeToggle");
  if (!themeToggleBtn) return;

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(isDark) {
    body.classList.toggle("dark", isDark);
    themeToggleBtn
      .querySelector('[data-icon="sun"]')
      .classList.toggle("hidden", isDark);
    themeToggleBtn
      .querySelector('[data-icon="moon"]')
      .classList.toggle("hidden", !isDark);
    localStorage.setItem("preferred-theme", isDark ? "dark" : "light");
  }

  const storedPreference = localStorage.getItem("preferred-theme");
  const initialIsDark = storedPreference
    ? storedPreference === "dark"
    : prefersDark.matches;
  applyTheme(initialIsDark);

  themeToggleBtn.addEventListener("click", () => {
    applyTheme(!body.classList.contains("dark"));
  });

  prefersDark.addEventListener("change", (event) => {
    if (!storedPreference) {
      applyTheme(event.matches);
    }
  });
}

function init() {
  initSidebar();
  initDropdowns();
  initSearch();
  initThemeToggle();
  initPageModule();
  initBarba();
}

document.addEventListener("DOMContentLoaded", init);
