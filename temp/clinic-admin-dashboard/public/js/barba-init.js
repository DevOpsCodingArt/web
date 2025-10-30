// ==================== BARBA.JS INITIALIZATION ====================
/**
 * BarbaJS page transition manager
 * Handles smooth page transitions with fade/slide animations
 * Manages script reinitialization after page transitions
 *
 * Features:
 * - Automatic page transitions without full page reload
 * - Smooth fade and slide animations
 * - Script reinitialization on page change
 * - Proper DOM cleanup
 * - Mobile-friendly (closes sidebar on transition)
 */

class BarbaTransitionManager {
  constructor() {
    this.currentPage = null;
    this.isTransitioning = false;
    this.pageModules = {};

    this.initBarba();
  }

  /**
   * Initialize Barba.js with custom configuration
   */
  initBarba() {
    // Configure Barba for the application
    barba.init({
      prefetchIgnore: true, // Disable automatic prefetching for consistent behavior
      cacheIgnore: true, // Disable caching to always get fresh data
      timeout: 5000, // Transition timeout in milliseconds
    });

    // Set up page transition
    this.setupTransition();

    // Set up hooks
    this.setupHooks();

    // Set up view
    this.setupView();
  }

  /**
   * Set up the page transition animations
   */
  setupTransition() {
    barba.transitions.create({
      name: "fade",
      once(data) {
        // First page load animation
        BarbaTransitionManager.instance.fadeIn(data.next.container);
      },
      leave(data) {
        // Exit animation for current page
        return BarbaTransitionManager.instance.fadeOut(data.current.container);
      },
      enter(data) {
        // Enter animation for new page
        return BarbaTransitionManager.instance.fadeIn(data.next.container);
      },
      after(data) {
        // Animation complete
      },
    });

    barba.transitions.create({
      name: "slide",
      leave(data) {
        return BarbaTransitionManager.instance.slideOut(data.current.container);
      },
      enter(data) {
        return BarbaTransitionManager.instance.slideIn(data.next.container);
      },
    });

    // Set default transition
    barba.transitions.default("fade");
  }

  /**
   * Set up Barba hooks for lifecycle events
   */
  setupHooks() {
    // Before transition starts
    barba.hooks.before((data) => {
      this.isTransitioning = true;
      console.log("🔄 Transitioning to:", data.next.namespace);
    });

    // After new page HTML is loaded
    barba.hooks.after((data) => {
      this.updatePageState(data);
      this.reinitializePageScripts(data.next.namespace);
      this.isTransitioning = false;
      console.log("✓ Transitioned to:", data.next.namespace);
    });

    // After transition completes
    barba.hooks.afterEnter((data) => {
      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // On error, fallback to full page reload
    barba.hooks.error((trigger, action) => {
      console.error("Barba error, reloading page:", trigger, action);
      window.location.href = action.url;
    });
  }

  /**
   * Set up Barba view namespace detection
   */
  setupView() {
    // Barba automatically detects data-barba-namespace on body
    // This allows page-specific handling
  }

  /**
   * Update page state and UI after transition
   */
  updatePageState(data) {
    this.currentPage = data.next.namespace;

    // Update sidebar active link
    const layoutManager = window.layoutManagerInstance;
    if (layoutManager) {
      layoutManager.updateActiveNavLink();
    }

    // Close mobile sidebar if open
    if (window.innerWidth < 1024) {
      const layoutManager = window.layoutManagerInstance;
      if (layoutManager) {
        layoutManager.closeSidebar();
      }
    }

    // Update page title
    const title = data.next.html.match(/<title>(.*?)<\/title>/);
    if (title && title[1]) {
      document.title = title[1];
    }
  }

  /**
   * Reinitialize page-specific scripts after transition
   */
  reinitializePageScripts(namespace) {
    // Dispatch custom event for page modules to listen to
    const event = new CustomEvent("pageTransitioned", {
      detail: { namespace },
    });
    document.dispatchEvent(event);

    // Kill existing page instances and create new ones
    this.cleanupPageModules();
    this.initializePageModules(namespace);
  }

  /**
   * Initialize page-specific modules
   */
  initializePageModules(namespace) {
    const container =
      document.getElementById("barba-container") ||
      document.querySelector('[data-barba="container"]');

    try {
      switch (namespace) {
        case "dashboard":
          if (window.DashboardPage) {
            this.pageModules.dashboard = new window.DashboardPage();
          }
          break;
        case "patients":
          if (window.PatientsPage) {
            this.pageModules.patients = new window.PatientsPage();
          }
          break;
        case "appointments":
          if (window.AppointmentsPage) {
            this.pageModules.appointments = new window.AppointmentsPage();
          }
          break;
        case "prescriptions":
          if (window.PrescriptionsPage) {
            this.pageModules.prescriptions = new window.PrescriptionsPage();
          }
          break;
        case "lab-orders":
          if (window.LabOrdersPage) {
            this.pageModules.labOrders = new window.LabOrdersPage();
          }
          break;
        case "operations":
          if (window.OperationsPage) {
            this.pageModules.operations = new window.OperationsPage();
          }
          break;
        case "billing":
          if (window.BillingPage) {
            this.pageModules.billing = new window.BillingPage();
          }
          break;
        case "reports":
          if (window.ReportsPage) {
            this.pageModules.reports = new window.ReportsPage();
          }
          break;
        case "settings":
          if (window.SettingsPage) {
            this.pageModules.settings = new window.SettingsPage();
          }
          break;
      }
    } catch (error) {
      console.error(`Error initializing ${namespace} page module:`, error);
    }
  }

  /**
   * Clean up page modules before transition
   */
  cleanupPageModules() {
    // Remove event listeners and clean up previous page
    Object.keys(this.pageModules).forEach((key) => {
      const module = this.pageModules[key];
      if (module && typeof module.destroy === "function") {
        module.destroy();
      }
    });
    this.pageModules = {};
  }

  /**
   * Fade out animation
   */
  fadeOut(container) {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.inOut",
    });
  }

  /**
   * Fade in animation
   */
  fadeIn(container) {
    // Reset container state
    gsap.set(container, { opacity: 0 });

    // Animate in
    return gsap.to(container, {
      opacity: 1,
      duration: 0.5,
      ease: "power2.inOut",
    });
  }

  /**
   * Slide out animation (to left)
   */
  slideOut(container) {
    return gsap.to(container, {
      x: -100,
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut",
    });
  }

  /**
   * Slide in animation (from right)
   */
  slideIn(container) {
    gsap.set(container, { x: 100, opacity: 0 });

    return gsap.to(container, {
      x: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power2.inOut",
    });
  }

  /**
   * Static instance getter for use in transitions
   */
  static get instance() {
    if (!window.barbaTransitionManager) {
      window.barbaTransitionManager = new BarbaTransitionManager();
    }
    return window.barbaTransitionManager;
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  // Small delay to ensure all scripts are loaded
  setTimeout(() => {
    BarbaTransitionManager.instance;
  }, 100);
});
