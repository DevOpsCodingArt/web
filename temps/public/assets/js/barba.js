/* Barba.js initialization and configuration */

import Barba from "https://cdn.jsdelivr.net/npm/@barba/core@3/+esm";

// Configuration for Barba
const barbaConfig = {
  prefetchIgnore: true,
  timeout: 7000,
};

export function initBarba() {
  // Apply Barba configuration
  Object.assign(Barba, barbaConfig);

  // Define transition styles
  const transitions = [
    "fade",
    "slide-right",
    "slide-left",
    "scale",
    "blur",
    "flip",
  ];
  let currentTransition = 0;

  // Register before hook
  Barba.on("before", (data) => {
    console.log("Barba: Navigating to", data.next.url);

    // Cycle through transitions for demo
    const transition = transitions[currentTransition % transitions.length];
    currentTransition++;

    // Add transition class
    const container = document.querySelector('[data-barba="container"]');
    if (container) {
      container.classList.add(transition, "is-leaving");
    }

    // Close any open modals/dropdowns
    closeAllModals();
    closeAllDropdowns();
  });

  // Register after hook
  Barba.on("after", (data) => {
    console.log("Barba: Successfully navigated to", data.current.url);

    // Remove transition classes
    const container = document.querySelector('[data-barba="container"]');
    if (container) {
      container.classList.remove("is-leaving", "is-entering");
    }

    // Re-initialize page-specific scripts
    reinitializePageModules();

    // Update scroll position
    window.scrollTo(0, 0);

    // Trigger analytics or other tracking
    if (window.gtag) {
      gtag("pageview", data.current.url);
    }
  });

  // Register error hook
  Barba.on("error", (error) => {
    console.error("Barba: Navigation error", error);
    // Fallback to full page reload on error
    window.location.href = error.url;
  });

  // Start Barba
  Barba.start();
}

function closeAllModals() {
  const modals = document.querySelectorAll('[id$="Modal"]');
  modals.forEach((modal) => {
    modal.classList.add("hidden");
  });
}

function closeAllDropdowns() {
  const dropdowns = document.querySelectorAll('[id$="Dropdown"]');
  dropdowns.forEach((dropdown) => {
    dropdown.classList.add("hidden");
  });
}

async function reinitializePageModules() {
  const body = document.body;
  const page = body.dataset.page;

  if (!page) return;

  try {
    switch (page) {
      case "dashboard": {
        const module = await import("./pages/dashboard.js");
        module.initDashboard?.();
        break;
      }
      case "patients-list": {
        const module = await import("./pages/patients.js");
        module.initPatients?.();
        break;
      }
      case "patient-detail": {
        const module = await import("./pages/patient-detail.js");
        module.initPatientDetail?.();
        break;
      }
      case "appointments": {
        const module = await import("./pages/appointments.js");
        module.initAppointments?.();
        break;
      }
      case "prescriptions": {
        const module = await import("./pages/prescriptions.js");
        module.initPrescriptions?.();
        break;
      }
      case "prescription-detail": {
        const module = await import("./pages/prescription-detail.js");
        module.initPrescriptionDetail?.();
        break;
      }
      case "lab-orders": {
        const module = await import("./pages/lab-orders.js");
        module.initLabOrders?.();
        break;
      }
      case "lab-order-detail": {
        const module = await import("./pages/lab-order-detail.js");
        module.initLabOrderDetail?.();
        break;
      }
      case "operations": {
        const module = await import("./pages/operations.js");
        module.initOperations?.();
        break;
      }
      case "operation-detail": {
        const module = await import("./pages/operation-detail.js");
        module.initOperationDetail?.();
        break;
      }
      case "billing": {
        const module = await import("./pages/billing.js");
        module.initBilling?.();
        break;
      }
      case "invoice-detail": {
        const module = await import("./pages/invoice-detail.js");
        module.initInvoiceDetail?.();
        break;
      }
      case "reports": {
        const module = await import("./pages/reports.js");
        module.initReports?.();
        break;
      }
      case "settings": {
        const module = await import("./pages/settings.js");
        module.initSettings?.();
        break;
      }
      default:
        console.warn(`No module loader found for page: ${page}`);
    }
  } catch (error) {
    console.error("Error reinitializing page module:", error);
  }
}
