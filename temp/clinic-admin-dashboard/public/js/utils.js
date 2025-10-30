// ==================== API CLIENT ====================
class APIClient {
  constructor(baseURL = "/api") {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || `HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  // Patients
  getPatients() {
    return this.request("/patients");
  }

  getPatient(id) {
    return this.request(`/patients/${id}`);
  }

  createPatient(data) {
    return this.request("/patients", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  updatePatient(id, data) {
    return this.request(`/patients/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  deletePatient(id) {
    return this.request(`/patients/${id}`, {
      method: "DELETE",
    });
  }

  // Appointments
  getAppointments() {
    return this.request("/appointments");
  }

  getAppointment(id) {
    return this.request(`/appointments/${id}`);
  }

  createAppointment(data) {
    return this.request("/appointments", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  updateAppointment(id, data) {
    return this.request(`/appointments/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  // Invoices
  getInvoices() {
    return this.request("/invoices");
  }

  getInvoice(id) {
    return this.request(`/invoices/${id}`);
  }

  createInvoice(data) {
    return this.request("/invoices", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // Dashboard
  getDashboardStats() {
    return this.request("/dashboard/stats");
  }
}

const apiClient = new APIClient();

// ==================== UI UTILITIES ====================
class UIUtils {
  static showLoading(element) {
    const spinner = document.createElement("div");
    spinner.className = "spinner";
    element.innerHTML = "";
    element.appendChild(spinner);
  }

  static showError(message, duration = 5000) {
    const toast = document.createElement("div");
    toast.className =
      "fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in-down z-50";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("opacity-0", "transition-opacity", "duration-300");
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  static showSuccess(message, duration = 3000) {
    const toast = document.createElement("div");
    toast.className =
      "fixed top-4 right-4 bg-accent-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in-down z-50";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("opacity-0", "transition-opacity", "duration-300");
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  static formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  static formatTime(date) {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  static formatDateTime(date) {
    return `${this.formatDate(date)} at ${this.formatTime(date)}`;
  }

  static formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }

  static showModal(title, content, actions = []) {
    // Remove existing modals
    const existingModal = document.querySelector("[data-modal]");
    if (existingModal) existingModal.remove();

    const modal = document.createElement("div");
    modal.setAttribute("data-modal", "true");
    modal.className = "modal-overlay";
    modal.innerHTML = `
      <div class="modal-content">
        <div class="flex items-center justify-between pb-6 border-b border-gray-200">
          <h2 class="text-2xl font-bold text-gray-900">${title}</h2>
          <button class="close-modal text-gray-500 hover:text-gray-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="py-6">
          ${content}
        </div>
        <div class="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
          ${actions
            .map(
              (action) =>
                `<button class="btn ${action.class}" data-action="${action.id}">${action.label}</button>`
            )
            .join("")}
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Close modal on overlay click
    modal.addEventListener("click", (e) => {
      if (e.target === modal) this.closeModal();
    });

    // Close modal on close button click
    modal
      .querySelector(".close-modal")
      ?.addEventListener("click", () => this.closeModal());

    // Attach action handlers
    actions.forEach((action) => {
      const button = modal.querySelector(`[data-action="${action.id}"]`);
      if (button && action.handler) {
        button.addEventListener("click", action.handler);
      }
    });
  }

  static closeModal() {
    const modal = document.querySelector("[data-modal]");
    if (modal) {
      modal.classList.add("opacity-0", "transition-opacity", "duration-300");
      setTimeout(() => modal.remove(), 300);
    }
  }
}

// ==================== FORM UTILITIES ====================
class FormUtils {
  static serializeForm(form) {
    const formData = new FormData(form);
    const data = {};
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }
    return data;
  }

  static populateForm(form, data) {
    Object.entries(data).forEach(([key, value]) => {
      const input = form.querySelector(`[name="${key}"]`);
      if (input) {
        if (input.type === "checkbox") {
          input.checked = value;
        } else if (input.type === "radio") {
          form.querySelector(
            `[name="${key}"][value="${value}"]`
          ).checked = true;
        } else {
          input.value = value;
        }
      }
    });
  }

  static clearForm(form) {
    form.reset();
    form.querySelectorAll("[data-error]").forEach((el) => el.remove());
  }

  static showFieldError(form, field, message) {
    const input = form.querySelector(`[name="${field}"]`);
    if (input) {
      input.classList.add("border-red-500");
      const error = document.createElement("div");
      error.className = "text-red-500 text-sm mt-1";
      error.textContent = message;
      input.parentNode.appendChild(error);
    }
  }

  static clearFieldErrors(form) {
    form.querySelectorAll("[name]").forEach((input) => {
      input.classList.remove("border-red-500");
    });
    form.querySelectorAll(".text-red-500").forEach((el) => el.remove());
  }
}

// ==================== TABLE UTILITIES ====================
class TableUtils {
  static createTable(columns, data) {
    const table = document.createElement("table");
    table.className = "w-full";

    // Header
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    columns.forEach((col) => {
      const th = document.createElement("th");
      th.className = "table-th";
      th.textContent = col.label;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Body
    const tbody = document.createElement("tbody");
    data.forEach((row, index) => {
      const tr = document.createElement("tr");
      tr.className =
        "hover:bg-gray-50 transition-colors duration-200 animate-fade-in";
      tr.style.animationDelay = `${index * 50}ms`;

      columns.forEach((col) => {
        const td = document.createElement("td");
        td.className = "table-td";

        if (col.render) {
          td.innerHTML = col.render(row[col.key], row);
        } else {
          td.textContent = row[col.key];
        }

        tr.appendChild(td);
      });

      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    return table;
  }

  static sortTable(data, column, direction = "asc") {
    return [...data].sort((a, b) => {
      const aVal = a[column];
      const bVal = b[column];

      if (aVal < bVal) return direction === "asc" ? -1 : 1;
      if (aVal > bVal) return direction === "asc" ? 1 : -1;
      return 0;
    });
  }

  static filterTable(data, search, columns) {
    const searchLower = search.toLowerCase();
    return data.filter((row) => {
      return columns.some((col) =>
        String(row[col]).toLowerCase().includes(searchLower)
      );
    });
  }
}

// ==================== CHART UTILITIES ====================
class ChartUtils {
  static initChart(canvasId, type, data, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    // Check if Chart.js is loaded
    if (typeof Chart === "undefined") {
      console.warn("Chart.js not loaded");
      return;
    }

    return new Chart(canvas, {
      type,
      data,
      options: {
        responsive: true,
        maintainAspectRatio: true,
        animation: {
          duration: 750,
        },
        ...options,
      },
    });
  }
}

// ==================== AUTHENTICATION ====================
class AuthUtils {
  static getAuthToken() {
    return localStorage.getItem("auth_token");
  }

  static setAuthToken(token) {
    localStorage.setItem("auth_token", token);
  }

  static clearAuthToken() {
    localStorage.removeItem("auth_token");
  }

  static isAuthenticated() {
    return !!this.getAuthToken();
  }

  static getCurrentUser() {
    const user = localStorage.getItem("current_user");
    return user ? JSON.parse(user) : null;
  }

  static setCurrentUser(user) {
    localStorage.setItem("current_user", JSON.stringify(user));
  }

  static logout() {
    this.clearAuthToken();
    localStorage.removeItem("current_user");
    window.location.href = "/";
  }
}

// ==================== STORAGE UTILITIES ====================
class StorageUtils {
  static set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  static get(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }

  static remove(key) {
    localStorage.removeItem(key);
  }

  static clear() {
    localStorage.clear();
  }
}

// Export for use in modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    APIClient,
    UIUtils,
    FormUtils,
    TableUtils,
    ChartUtils,
    AuthUtils,
    StorageUtils,
  };
}
