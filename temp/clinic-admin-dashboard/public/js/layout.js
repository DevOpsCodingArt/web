// ==================== LAYOUT MANAGER ====================
class LayoutManager {
  constructor() {
    this.sidebar = document.getElementById("sidebar");
    this.sidebarToggle = document.getElementById("sidebarToggle");
    this.logoutBtn = document.getElementById("logoutBtn");
    this.mainContent = document.getElementById("mainContent");
    this.currentPage = this.getPageFromURL();

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.updateActiveNavLink();
    this.setupMediaQuery();
  }

  setupEventListeners() {
    // Sidebar toggle
    this.sidebarToggle?.addEventListener("click", () => this.toggleSidebar());

    // Close sidebar when clicking a nav link on mobile
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 1024) {
          this.closeSidebar();
        }
      });
    });

    // Logout
    this.logoutBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      this.logout();
    });

    // Close sidebar on overlay click (mobile)
    document.addEventListener("click", (e) => {
      if (window.innerWidth < 1024) {
        const isClickInsideSidebar = this.sidebar?.contains(e.target);
        const isClickOnToggle = this.sidebarToggle?.contains(e.target);

        if (
          !isClickInsideSidebar &&
          !isClickOnToggle &&
          this.sidebar?.classList.contains("translate-x-0")
        ) {
          this.closeSidebar();
        }
      }
    });
  }

  toggleSidebar() {
    this.sidebar?.classList.toggle("-translate-x-full");
  }

  closeSidebar() {
    this.sidebar?.classList.add("-translate-x-full");
  }

  openSidebar() {
    this.sidebar?.classList.remove("-translate-x-full");
  }

  setupMediaQuery() {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    mediaQuery.addEventListener("change", (e) => {
      if (e.matches) {
        this.openSidebar();
      }
    });
  }

  getPageFromURL() {
    const path = window.location.pathname;
    if (path === "/" || path === "/dashboard") return "dashboard";
    return path.split("/")[1];
  }

  updateActiveNavLink() {
    const currentPath = window.location.pathname;
    document.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (
        href === currentPath ||
        (currentPath === "/" && href === "/dashboard")
      ) {
        link.classList.add(
          "bg-primary-50",
          "text-primary-700",
          "font-semibold"
        );
        link.classList.remove("text-gray-700");
      }
    });
  }

  logout() {
    if (confirm("Are you sure you want to logout?")) {
      AuthUtils.logout();
    }
  }

  showLoading() {
    UIUtils.showLoading(this.mainContent);
  }

  setContent(html) {
    this.mainContent.innerHTML = html;
    // Re-animate content
    this.mainContent.classList.remove("animate-fade-in");
    void this.mainContent.offsetWidth; // Trigger reflow
    this.mainContent.classList.add("animate-fade-in");
  }
}

// Initialize layout when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.layoutManagerInstance = new LayoutManager();
});

// Re-initialize layout after Barba transitions
document.addEventListener("pageTransitioned", () => {
  // Update sidebar and event listeners for new DOM
  if (window.layoutManagerInstance) {
    window.layoutManagerInstance.sidebar = document.getElementById("sidebar");
    window.layoutManagerInstance.sidebarToggle =
      document.getElementById("sidebarToggle");
    window.layoutManagerInstance.logoutBtn =
      document.getElementById("logoutBtn");
    window.layoutManagerInstance.mainContent =
      document.getElementById("mainContent");
    window.layoutManagerInstance.setupEventListeners();
    window.layoutManagerInstance.updateActiveNavLink();
  }
});
