// ==================== PATIENTS PAGE ====================
class PatientsPage {
  constructor() {
    this.patients = [];
    this.filteredPatients = [];
    this.init();
  }

  async init() {
    try {
      await this.loadPatients();
      this.setupEventListeners();
    } catch (error) {
      console.error("Patients page init error:", error);
      UIUtils.showError("Failed to load patients");
    }
  }

  async loadPatients() {
    try {
      const table = document.getElementById("patientsTable");
      table.innerHTML =
        '<tr><td class="table-td text-center text-gray-500 py-8" colspan="6"><div class="spinner mx-auto"></div></td></tr>';

      this.patients = await apiClient.getPatients();
      this.filteredPatients = [...this.patients];
      this.renderTable();
    } catch (error) {
      console.error("Error loading patients:", error);
      const table = document.getElementById("patientsTable");
      table.innerHTML =
        '<tr><td class="table-td text-center text-red-500 py-8" colspan="6">Error loading patients</td></tr>';
    }
  }

  renderTable() {
    const table = document.getElementById("patientsTable");
    table.innerHTML = "";

    if (this.filteredPatients.length === 0) {
      table.innerHTML =
        '<tr><td class="table-td text-center text-gray-500 py-8" colspan="6">No patients found</td></tr>';
      return;
    }

    this.filteredPatients.forEach((patient, index) => {
      const row = document.createElement("tr");
      row.className =
        "hover:bg-gray-50 transition-colors duration-200 animate-fade-in";
      row.style.animationDelay = `${index * 50}ms`;

      const lastAppointment = patient.last_appointment_date
        ? UIUtils.formatDate(patient.last_appointment_date)
        : "Never";

      row.innerHTML = `
        <td class="table-td font-medium">${patient.first_name} ${
        patient.last_name
      }</td>
        <td class="table-td">${patient.email}</td>
        <td class="table-td">${patient.phone}</td>
        <td class="table-td">${UIUtils.formatDate(patient.date_of_birth)}</td>
        <td class="table-td">${lastAppointment}</td>
        <td class="table-td">
          <div class="flex gap-2">
            <button class="btn btn-sm btn-primary view-btn" data-id="${
              patient.patient_id
            }">View</button>
            <button class="btn btn-sm btn-secondary edit-btn" data-id="${
              patient.patient_id
            }">Edit</button>
            <button class="btn btn-sm btn-danger delete-btn" data-id="${
              patient.patient_id
            }">Delete</button>
          </div>
        </td>
      `;

      table.appendChild(row);
    });

    // Attach event listeners
    this.attachRowListeners();
  }

  attachRowListeners() {
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("button").dataset.id;
        window.location.href = `/patients/${id}`;
      });
    });

    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("button").dataset.id;
        this.showEditPatientModal(id);
      });
    });

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("button").dataset.id;
        this.showDeleteConfirm(id);
      });
    });
  }

  setupEventListeners() {
    // Search
    document.getElementById("patientSearch")?.addEventListener("input", (e) => {
      this.filterPatients(e.target.value);
    });

    // Sort
    document.getElementById("sortBy")?.addEventListener("change", (e) => {
      this.sortPatients(e.target.value);
    });

    // Add patient button
    document.getElementById("addPatientBtn")?.addEventListener("click", () => {
      this.showAddPatientModal();
    });

    // Sidebar toggle
    document.getElementById("sidebarToggle")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.toggle("-translate-x-full");
    });

    // Logout
    document.getElementById("logoutBtn")?.addEventListener("click", (e) => {
      e.preventDefault();
      if (confirm("Are you sure you want to logout?")) {
        AuthUtils.logout();
      }
    });
  }

  filterPatients(search) {
    const searchLower = search.toLowerCase();
    this.filteredPatients = this.patients.filter(
      (patient) =>
        patient.first_name.toLowerCase().includes(searchLower) ||
        patient.last_name.toLowerCase().includes(searchLower) ||
        patient.email.toLowerCase().includes(searchLower) ||
        patient.phone.includes(search)
    );
    this.renderTable();
  }

  sortPatients(sortBy) {
    if (sortBy === "name") {
      this.filteredPatients.sort((a, b) =>
        `${a.first_name} ${a.last_name}`.localeCompare(
          `${b.first_name} ${b.last_name}`
        )
      );
    } else if (sortBy === "date") {
      this.filteredPatients.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
    }
    this.renderTable();
  }

  showAddPatientModal() {
    const formHTML = `
      <form id="patientForm">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="form-label">First Name</label>
            <input type="text" name="first_name" class="form-input" required />
          </div>
          <div>
            <label class="form-label">Last Name</label>
            <input type="text" name="last_name" class="form-input" required />
          </div>
          <div>
            <label class="form-label">Email</label>
            <input type="email" name="email" class="form-input" required />
          </div>
          <div>
            <label class="form-label">Phone</label>
            <input type="tel" name="phone" class="form-input" required />
          </div>
          <div>
            <label class="form-label">Date of Birth</label>
            <input type="date" name="date_of_birth" class="form-input" required />
          </div>
          <div>
            <label class="form-label">Gender</label>
            <select name="gender" class="form-input">
              <option value="">Select Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div class="md:col-span-2">
            <label class="form-label">Address</label>
            <input type="text" name="address" class="form-input" />
          </div>
        </div>
      </form>
    `;

    UIUtils.showModal("Add New Patient", formHTML, [
      {
        id: "save",
        label: "Save Patient",
        class: "btn-primary",
        handler: () => this.savePatient(),
      },
      {
        id: "cancel",
        label: "Cancel",
        class: "btn-secondary",
        handler: () => UIUtils.closeModal(),
      },
    ]);
  }

  async savePatient() {
    const form = document.querySelector("#patientForm");
    const data = FormUtils.serializeForm(form);

    try {
      await apiClient.createPatient(data);
      UIUtils.showSuccess("Patient added successfully");
      UIUtils.closeModal();
      await this.loadPatients();
    } catch (error) {
      UIUtils.showError("Failed to add patient: " + error.message);
    }
  }

  showEditPatientModal(id) {
    const patient = this.patients.find((p) => p.patient_id === id);
    if (!patient) return;

    const formHTML = `
      <form id="editPatientForm">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="form-label">First Name</label>
            <input type="text" name="first_name" class="form-input" value="${
              patient.first_name
            }" required />
          </div>
          <div>
            <label class="form-label">Last Name</label>
            <input type="text" name="last_name" class="form-input" value="${
              patient.last_name
            }" required />
          </div>
          <div>
            <label class="form-label">Email</label>
            <input type="email" name="email" class="form-input" value="${
              patient.email
            }" required />
          </div>
          <div>
            <label class="form-label">Phone</label>
            <input type="tel" name="phone" class="form-input" value="${
              patient.phone
            }" required />
          </div>
          <div>
            <label class="form-label">Date of Birth</label>
            <input type="date" name="date_of_birth" class="form-input" value="${
              patient.date_of_birth
            }" required />
          </div>
          <div>
            <label class="form-label">Gender</label>
            <select name="gender" class="form-input">
              <option value="">Select Gender</option>
              <option value="Female" ${
                patient.gender === "Female" ? "selected" : ""
              }>Female</option>
              <option value="Male" ${
                patient.gender === "Male" ? "selected" : ""
              }>Male</option>
              <option value="Other" ${
                patient.gender === "Other" ? "selected" : ""
              }>Other</option>
            </select>
          </div>
          <div class="md:col-span-2">
            <label class="form-label">Address</label>
            <input type="text" name="address" class="form-input" value="${
              patient.address || ""
            }" />
          </div>
        </div>
      </form>
    `;

    UIUtils.showModal("Edit Patient", formHTML, [
      {
        id: "save",
        label: "Update Patient",
        class: "btn-primary",
        handler: () => this.updatePatient(id),
      },
      {
        id: "cancel",
        label: "Cancel",
        class: "btn-secondary",
        handler: () => UIUtils.closeModal(),
      },
    ]);
  }

  async updatePatient(id) {
    const form = document.querySelector("#editPatientForm");
    const data = FormUtils.serializeForm(form);

    try {
      await apiClient.updatePatient(id, data);
      UIUtils.showSuccess("Patient updated successfully");
      UIUtils.closeModal();
      await this.loadPatients();
    } catch (error) {
      UIUtils.showError("Failed to update patient: " + error.message);
    }
  }

  showDeleteConfirm(id) {
    const confirmHTML =
      '<p class="text-gray-700">Are you sure you want to delete this patient? This action cannot be undone.</p>';

    UIUtils.showModal("Delete Patient", confirmHTML, [
      {
        id: "confirm",
        label: "Delete",
        class: "btn-danger",
        handler: () => this.deletePatient(id),
      },
      {
        id: "cancel",
        label: "Cancel",
        class: "btn-secondary",
        handler: () => UIUtils.closeModal(),
      },
    ]);
  }

  async deletePatient(id) {
    try {
      await apiClient.deletePatient(id);
      UIUtils.showSuccess("Patient deleted successfully");
      UIUtils.closeModal();
      await this.loadPatients();
    } catch (error) {
      UIUtils.showError("Failed to delete patient: " + error.message);
    }
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new PatientsPage();
});
