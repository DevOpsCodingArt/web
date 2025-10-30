import Chart from "https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js";

function renderCharts() {
  const financialCtx = document.getElementById("financialReportChart");
  if (financialCtx) {
    new Chart(financialCtx, {
      type: "bar",
      data: {
        labels: ["Q1", "Q2", "Q3", "Q4"],
        datasets: [
          {
            label: "Revenue",
            data: [180000, 210000, 230000, 260000],
            backgroundColor: "#2b8eff",
          },
          {
            label: "Expenses",
            data: [90000, 100000, 110000, 120000],
            backgroundColor: "#f97316",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "bottom" },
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
        },
      },
    });
  }

  const operationalCtx = document.getElementById("operationalReportChart");
  if (operationalCtx) {
    new Chart(operationalCtx, {
      type: "line",
      data: {
        labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
        datasets: [
          {
            label: "Appointments Completed",
            data: [320, 340, 360, 380, 410, 425, 440],
            borderColor: "#10b981",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            fill: true,
            tension: 0.4,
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
            grid: { color: "rgba(148, 163, 184, 0.15)" },
          },
          x: {
            grid: { display: false },
          },
        },
      },
    });
  }
}

function initTabs() {
  const tabButtons = document.querySelectorAll("[data-report-tab]");
  const sections = document.querySelectorAll("[data-report-section]");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.reportTab;
      tabButtons.forEach((tab) =>
        tab.classList.remove("bg-primary-50", "text-primary-600")
      );
      sections.forEach((section) => {
        if (section.dataset.reportSection === target) {
          section.classList.remove("hidden");
          section.dataset.transition = "fade";
        } else {
          section.classList.add("hidden");
        }
      });
      button.classList.add("bg-primary-50", "text-primary-600");
    });
  });
}

export function initReports() {
  initTabs();
  renderCharts();
}
