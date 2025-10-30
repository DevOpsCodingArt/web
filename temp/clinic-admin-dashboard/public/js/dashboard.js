// ==================== DASHBOARD PAGE ====================
class DashboardPage {
  constructor() {
    this.init();
  }

  async init() {
    try {
      await this.loadDashboardStats();
      await this.loadRecentAppointments();
      this.initCharts();
    } catch (error) {
      console.error("Dashboard init error:", error);
      UIUtils.showError("Failed to load dashboard data");
    }
  }

  async loadDashboardStats() {
    try {
      const stats = await apiClient.getDashboardStats();

      document.getElementById("totalPatients").textContent =
        stats.totalPatients;
      document.getElementById("upcomingAppointments").textContent =
        stats.upcomingAppointments;
      document.getElementById("monthlyRevenue").textContent =
        UIUtils.formatCurrency(stats.monthlyRevenue);
      document.getElementById("noShowRate").textContent =
        stats.noShowRate + "%";
    } catch (error) {
      console.error("Error loading dashboard stats:", error);
      UIUtils.showError("Failed to load statistics");
    }
  }

  async loadRecentAppointments() {
    try {
      const appointments = await apiClient.getAppointments();
      const recent = appointments.slice(0, 5);

      const tbody = document.getElementById("recentAppointmentsTable");
      tbody.innerHTML = "";

      if (recent.length === 0) {
        tbody.innerHTML =
          '<tr><td class="table-td text-center text-gray-500 py-8" colspan="5">No appointments found</td></tr>';
        return;
      }

      recent.forEach((apt, index) => {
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
          <td class="table-td">${patientName}</td>
          <td class="table-td">${doctorName}</td>
          <td class="table-td">${UIUtils.formatDateTime(apt.start_time)}</td>
          <td class="table-td">
            <span class="${statusColor}">${apt.status}</span>
          </td>
          <td class="table-td">
            <button class="btn btn-sm btn-primary">View</button>
          </td>
        `;

        tbody.appendChild(row);
      });
    } catch (error) {
      console.error("Error loading recent appointments:", error);
      const tbody = document.getElementById("recentAppointmentsTable");
      tbody.innerHTML =
        '<tr><td class="table-td text-center text-red-500 py-8" colspan="5">Error loading appointments</td></tr>';
    }
  }

  initCharts() {
    this.initRevenueChart();
    this.initStatusChart();
  }

  initRevenueChart() {
    // Mock data for revenue chart
    ChartUtils.initChart(
      "revenueChart",
      "line",
      {
        labels: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        datasets: [
          {
            label: "Monthly Revenue",
            data: [
              4000, 3000, 2000, 2780, 1890, 2390, 3490, 4200, 3800, 4100, 4500,
              5200,
            ],
            borderColor: "#0284c7",
            backgroundColor: "rgba(2, 132, 199, 0.1)",
            borderWidth: 2,
            fill: true,
            tension: 0.4,
          },
        ],
      },
      {
        plugins: {
          legend: {
            display: true,
            position: "top",
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      }
    );
  }

  initStatusChart() {
    // Mock data for status chart
    ChartUtils.initChart(
      "statusChart",
      "doughnut",
      {
        labels: ["Completed", "Scheduled", "Cancelled", "No-Show"],
        datasets: [
          {
            data: [300, 150, 50, 30],
            backgroundColor: ["#22c55e", "#0284c7", "#ef4444", "#f59e0b"],
            borderColor: "#fff",
            borderWidth: 2,
          },
        ],
      },
      {
        plugins: {
          legend: {
            position: "bottom",
          },
        },
      }
    );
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
  new DashboardPage();

  // Sidebar toggle
  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebar = document.getElementById("sidebar");

  sidebarToggle?.addEventListener("click", () => {
    sidebar?.classList.toggle("-translate-x-full");
  });

  // Logout button
  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    if (confirm("Are you sure you want to logout?")) {
      AuthUtils.logout();
    }
  });
});
