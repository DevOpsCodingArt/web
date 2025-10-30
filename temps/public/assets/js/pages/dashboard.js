import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm";
import Chart from "https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js";

const sampleStats = {
  totalPatients: 1240,
  upcomingAppointments: 18,
  revenueThisMonth: 84520,
  noShowRate: 6.4,
};

const sampleAppointments = [
  {
    patient: "Sarah Connor",
    doctor: "Dr. Elaine Rivers",
    time: dayjs().add(2, "hour").format("MMM D, h:mm A"),
    status: "Scheduled",
  },
  {
    patient: "Maria Lopez",
    doctor: "Dr. Hannah Greene",
    time: dayjs().add(4, "hour").format("MMM D, h:mm A"),
    status: "Confirmed",
  },
  {
    patient: "Janice Lee",
    doctor: "Dr. Priya Patel",
    time: dayjs().add(1, "day").format("MMM D, h:mm A"),
    status: "Scheduled",
  },
];

const kpiSeries = {
  revenue: {
    labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    values: [62000, 71200, 68900, 75400, 80250, 83010, 84520],
  },
  appointments: {
    labels: ["Scheduled", "Completed", "Cancelled", "No-Show"],
    values: [48, 132, 12, 6],
    colors: ["#2b8eff", "#10b981", "#f97316", "#ef4444"],
  },
};

function renderStats() {
  document.querySelector('[data-stat="total-patients"]').textContent =
    sampleStats.totalPatients.toLocaleString();
  document.querySelector('[data-stat="upcoming-appointments"]').textContent =
    sampleStats.upcomingAppointments;
  document.querySelector(
    '[data-stat="revenue-month"]'
  ).textContent = `$${sampleStats.revenueThisMonth.toLocaleString()}`;
  document.querySelector(
    '[data-stat="no-show-rate"]'
  ).textContent = `${sampleStats.noShowRate}%`;
}

function renderRecentAppointments() {
  const tableBody = document.querySelector("#recentAppointments tbody");
  if (!tableBody) return;

  tableBody.innerHTML = sampleAppointments
    .map((appt) => {
      const statusClass =
        appt.status === "Completed"
          ? "bg-emerald-100 text-emerald-700"
          : appt.status === "Cancelled"
          ? "bg-rose-100 text-rose-700"
          : "bg-sky-100 text-sky-700";

      return `
        <tr class="border-b border-slate-100 last:border-none">
          <td class="px-4 py-3 text-sm font-medium text-slate-700">${appt.patient}</td>
          <td class="px-4 py-3 text-sm text-slate-500">${appt.doctor}</td>
          <td class="px-4 py-3 text-sm text-slate-500">${appt.time}</td>
          <td class="px-4 py-3 text-sm">
            <span class="badge ${statusClass}">${appt.status}</span>
          </td>
          <td class="px-4 py-3">
            <div class="flex items-center gap-2">
              <button class="btn-secondary text-xs">View</button>
              <button class="btn-primary text-xs">Mark Complete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderRevenueChart() {
  const ctx = document.getElementById("revenueChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: "line",
    data: {
      labels: kpiSeries.revenue.labels,
      datasets: [
        {
          label: "Revenue",
          data: kpiSeries.revenue.values,
          borderColor: "#2b8eff",
          backgroundColor: "rgba(43, 142, 255, 0.1)",
          tension: 0.4,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
      },
      scales: {
        y: {
          ticks: {
            callback(value) {
              return `$${value / 1000}k`;
            },
          },
          grid: { color: "rgba(148, 163, 184, 0.15)" },
        },
        x: {
          grid: { display: false },
        },
      },
    },
  });
}

function renderAppointmentStatusChart() {
  const ctx = document.getElementById("appointmentStatusChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: kpiSeries.appointments.labels,
      datasets: [
        {
          data: kpiSeries.appointments.values,
          backgroundColor: kpiSeries.appointments.colors,
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      cutout: "60%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            usePointStyle: true,
            padding: 16,
          },
        },
      },
    },
  });
}

export function initDashboard() {
  renderStats();
  renderRecentAppointments();
  renderRevenueChart();
  renderAppointmentStatusChart();
}
