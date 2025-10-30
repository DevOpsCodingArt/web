// ==================== APPOINTMENTS PAGE ====================
class AppointmentsPage {
  constructor() {
    this.appointments = [];
    this.filteredAppointments = [];
    this.init();
  }

  async init() {
    try {
      await this.loadAppointments();
      this.setupEventListeners();
    } catch (error) {
      console.error("Appointments page init error:", error);
      UIUtils.showError("Failed to load appointments");
    }
  }

  async loadAppointments() {
    try {
      this.appointments = await apiClient.getAppointments();
      this.filteredAppointments = [...this.appointments];
      this.renderTable();
    } catch (error) {
      console.error("Error loading appointments:", error);
      const table = document.getElementById("appointmentsTable");
      table.innerHTML =
        '<tr><td class="table-td text-center text-red-500 py-8" colspan="6">Error loading appointments</td></tr>';
    }
  }

  renderTable() {
    const table = document.getElementById("appointmentsTable");
    table.innerHTML = "";

    if (this.filteredAppointments.length === 0) {
      table.innerHTML =
        '<tr><td class="table-td text-center text-gray-500 py-8" colspan="6">No appointments found</td></tr>';
      return;
    }

    this.filteredAppointments.forEach((apt, index) => {
      const row = document.createElement("tr");
      row.className =
        "hover:bg-gray-50 transition-colors duration-200 animate-fade-in";
      row.style.animationDelay = `${index * 50}ms`;

      const patientName = apt.patients
        ? `${apt.patients.first_name} ${apt.patients.last_name}`
        : "Unknown";
      const doctorName = apt.doctors
        ? `${apt.doctors.first_name} ${apt.doctors.last_name}`
        : "Unknown";
      const statusColor = this.getStatusColor(apt.status);

      row.innerHTML = `
        <td class="table-td">${UIUtils.formatDateTime(apt.start_time)}</td>
        <td class="table-td font-medium">${patientName}</td>
        <td class="table-td">${doctorName}</td>
        <td class="table-td">${apt.reason || "-"}</td>
        <td class="table-td">
          <span class="${statusColor}">${apt.status}</span>
        </td>
        <td class="table-td">
          <div class="flex gap-2">
            <button class="btn btn-sm btn-primary view-btn" data-id="${
              apt.appointment_id
            }">View</button>
            <button class="btn btn-sm btn-secondary edit-btn" data-id="${
              apt.appointment_id
            }">Edit</button>
          </div>
        </td>
      `;

      table.appendChild(row);
    });

    this.attachRowListeners();
  }

  attachRowListeners() {
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("button").dataset.id;
        this.showAppointmentDetail(id);
      });
    });

    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("button").dataset.id;
        this.showEditAppointmentModal(id);
      });
    });
  }

  setupEventListeners() {
    document
      .getElementById("bookAppointmentBtn")
      ?.addEventListener("click", () => {
        this.showBookAppointmentModal();
      });

    document.getElementById("filterDate")?.addEventListener("change", () => {
      this.applyFilters();
    });

    document.getElementById("filterDoctor")?.addEventListener("change", () => {
      this.applyFilters();
    });

    document.getElementById("filterStatus")?.addEventListener("change", () => {
      this.applyFilters();
    });

    document.getElementById("sidebarToggle")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.toggle("-translate-x-full");
    });

    document.getElementById("logoutBtn")?.addEventListener("click", (e) => {
      e.preventDefault();
      if (confirm("Are you sure you want to logout?")) {
        AuthUtils.logout();
      }
    });
  }

  applyFilters() {
    const date = document.getElementById("filterDate").value;
    const doctor = document.getElementById("filterDoctor").value;
    const status = document.getElementById("filterStatus").value;

    this.filteredAppointments = this.appointments.filter((apt) => {
      let match = true;

      if (date) {
        const aptDate = new Date(apt.start_time).toISOString().split("T")[0];
        match = match && aptDate === date;
      }

      if (doctor && apt.doctors) {
        match = match && apt.doctors.doctor_id.toString() === doctor;
      }

      if (status) {
        match = match && apt.status === status;
      }

      return match;
    });

    this.renderTable();
  }

  showBookAppointmentModal() {
    const formHTML = `
      <form id="appointmentForm">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="form-label">Patient</label>
            <select name="patient_id" class="form-input" required>
              <option value="">Select Patient</option>
            </select>
          </div>
          <div>
            <label class="form-label">Doctor</label>
            <select name="doctor_id" class="form-input" required>
              <option value="">Select Doctor</option>
            </select>
          </div>
          <div>
            <label class="form-label">Date</label>
            <input type="date" name="appointment_date" class="form-input" required />
          </div>
          <div>
            <label class="form-label">Time</label>
            <input type="time" name="appointment_time" class="form-input" required />
          </div>
          <div>
            <label class="form-label">Reason</label>
            <input type="text" name="reason" class="form-input" />
          </div>
          <div>
            <label class="form-label">Status</label>
            <select name="status" class="form-input">
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </form>
    `;

    UIUtils.showModal("Book New Appointment", formHTML, [
      {
        id: "save",
        label: "Book Appointment",
        class: "btn-primary",
        handler: () => this.saveAppointment(),
      },
      {
        id: "cancel",
        label: "Cancel",
        class: "btn-secondary",
        handler: () => UIUtils.closeModal(),
      },
    ]);
  }

  async saveAppointment() {
    const form = document.querySelector("#appointmentForm");
    const formData = FormUtils.serializeForm(form);

    // Combine date and time into start_time
    const startTime = new Date(
      `${formData.appointment_date}T${formData.appointment_time}`
    ).toISOString();

    const data = {
      patient_id: parseInt(formData.patient_id),
      doctor_id: parseInt(formData.doctor_id),
      start_time: startTime,
      reason: formData.reason,
      status: formData.status,
    };

    try {
      await apiClient.createAppointment(data);
      UIUtils.showSuccess("Appointment booked successfully");
      UIUtils.closeModal();
      await this.loadAppointments();
    } catch (error) {
      UIUtils.showError("Failed to book appointment: " + error.message);
    }
  }

  showAppointmentDetail(id) {
    const apt = this.appointments.find((a) => a.appointment_id === id);
    if (!apt) return;

    const patientName = apt.patients
      ? `${apt.patients.first_name} ${apt.patients.last_name}`
      : "Unknown";
    const doctorName = apt.doctors
      ? `${apt.doctors.first_name} ${apt.doctors.last_name}`
      : "Unknown";

    const detailHTML = `
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <p class="text-sm text-gray-600">Patient</p>
            <p class="text-lg font-semibold text-gray-900">${patientName}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Doctor</p>
            <p class="text-lg font-semibold text-gray-900">${doctorName}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Date & Time</p>
            <p class="text-lg font-semibold text-gray-900">${UIUtils.formatDateTime(
              apt.start_time
            )}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Status</p>
            <span class="badge badge-info">${apt.status}</span>
          </div>
          <div class="col-span-2">
            <p class="text-sm text-gray-600">Reason</p>
            <p class="text-lg font-semibold text-gray-900">${
              apt.reason || "-"
            }</p>
          </div>
        </div>
      </div>
    `;

    UIUtils.showModal("Appointment Details", detailHTML, [
      {
        id: "close",
        label: "Close",
        class: "btn-secondary",
        handler: () => UIUtils.closeModal(),
      },
    ]);
  }

  showEditAppointmentModal(id) {
    const apt = this.appointments.find((a) => a.appointment_id === id);
    if (!apt) return;

    const date = new Date(apt.start_time);
    const dateStr = date.toISOString().split("T")[0];
    const timeStr = `${String(date.getHours()).padStart(2, "0")}:${String(
      date.getMinutes()
    ).padStart(2, "0")}`;

    const formHTML = `
      <form id="editAppointmentForm">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="form-label">Date</label>
            <input type="date" name="appointment_date" class="form-input" value="${dateStr}" required />
          </div>
          <div>
            <label class="form-label">Time</label>
            <input type="time" name="appointment_time" class="form-input" value="${timeStr}" required />
          </div>
          <div>
            <label class="form-label">Reason</label>
            <input type="text" name="reason" class="form-input" value="${
              apt.reason || ""
            }" />
          </div>
          <div>
            <label class="form-label">Status</label>
            <select name="status" class="form-input">
              <option value="Scheduled" ${
                apt.status === "Scheduled" ? "selected" : ""
              }>Scheduled</option>
              <option value="Completed" ${
                apt.status === "Completed" ? "selected" : ""
              }>Completed</option>
              <option value="Cancelled" ${
                apt.status === "Cancelled" ? "selected" : ""
              }>Cancelled</option>
              <option value="No-Show" ${
                apt.status === "No-Show" ? "selected" : ""
              }>No-Show</option>
            </select>
          </div>
        </div>
      </form>
    `;

    UIUtils.showModal("Edit Appointment", formHTML, [
      {
        id: "save",
        label: "Update Appointment",
        class: "btn-primary",
        handler: () => this.updateAppointment(id),
      },
      {
        id: "cancel",
        label: "Cancel",
        class: "btn-secondary",
        handler: () => UIUtils.closeModal(),
      },
    ]);
  }

  async updateAppointment(id) {
    const form = document.querySelector("#editAppointmentForm");
    const formData = FormUtils.serializeForm(form);

    const startTime = new Date(
      `${formData.appointment_date}T${formData.appointment_time}`
    ).toISOString();

    const data = {
      start_time: startTime,
      reason: formData.reason,
      status: formData.status,
    };

    try {
      await apiClient.updateAppointment(id, data);
      UIUtils.showSuccess("Appointment updated successfully");
      UIUtils.closeModal();
      await this.loadAppointments();
    } catch (error) {
      UIUtils.showError("Failed to update appointment: " + error.message);
    }
  }

  getStatusColor(status) {
    const colors = {
      Completed: "badge badge-success",
      Scheduled: "badge badge-info",
      Cancelled: "badge badge-danger",
      "No-Show": "badge badge-warning",
    };
    return colors[status] || "badge badge-info";
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new AppointmentsPage();
});
