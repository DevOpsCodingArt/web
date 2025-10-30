import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm";

const patientProfile = {
  id: 1,
  name: "Sarah Connor",
  dob: "1986-04-12",
  phone: "+1 (502) 123-4567",
  email: "sarah.connor@example.com",
  address: "123 Wellness Ave, Louisville, KY",
  bloodType: "O+",
  allergies: ["Penicillin"],
  totalVisits: 14,
  outstandingBalance: 285.0,
  upcomingAppointment: dayjs().add(3, "day").format("MMM D, YYYY h:mm A"),
};

const tabData = {
  appointments: [
    {
      id: 105,
      doctor: "Dr. Elaine Rivers",
      date: dayjs().subtract(12, "day").format("MMM D, YYYY"),
      status: "Completed",
      doctorFeePaid: true,
    },
    {
      id: 115,
      doctor: "Dr. Hannah Greene",
      date: dayjs().add(3, "day").format("MMM D, YYYY h:mm A"),
      status: "Scheduled",
      doctorFeePaid: false,
    },
  ],
  prescriptions: [
    {
      id: 98,
      doctor: "Dr. Elaine Rivers",
      date: dayjs().subtract(12, "day").format("MMM D, YYYY"),
      status: "Dispensed",
    },
  ],
  labOrders: [
    {
      id: 54,
      doctor: "Dr. Priya Patel",
      date: dayjs().subtract(8, "day").format("MMM D, YYYY"),
      status: "Results Pending",
    },
  ],
  operations: [],
  billing: [
    {
      invoiceNumber: "INV-2045",
      date: dayjs().subtract(18, "day").format("MMM D, YYYY"),
      amount: 420,
      status: "Unpaid",
    },
    {
      invoiceNumber: "INV-2088",
      date: dayjs().subtract(35, "day").format("MMM D, YYYY"),
      amount: 180,
      status: "Paid",
    },
  ],
  notes: [
    {
      id: 1,
      author: "Dr. Elaine Rivers",
      createdAt: dayjs().subtract(12, "day").format("MMM D, YYYY h:mm A"),
      content:
        "Patient recovering well from treatment. Monitor hormone levels next visit.",
    },
  ],
};

function renderProfile() {
  document.querySelector('[data-patient="name"]').textContent =
    patientProfile.name;
  document.querySelector('[data-patient="dob"]').textContent = dayjs(
    patientProfile.dob
  ).format("MMM D, YYYY");
  document.querySelector('[data-patient="phone"]').textContent =
    patientProfile.phone;
  document.querySelector('[data-patient="email"]').textContent =
    patientProfile.email;
  document.querySelector('[data-patient="address"]').textContent =
    patientProfile.address;
  document.querySelector('[data-patient="blood-type"]').textContent =
    patientProfile.bloodType;
  document.querySelector('[data-patient="allergies"]').textContent =
    patientProfile.allergies.join(", ");
  document.querySelector('[data-patient="total-visits"]').textContent =
    patientProfile.totalVisits;
  document.querySelector(
    '[data-patient="balance"]'
  ).textContent = `$${patientProfile.outstandingBalance.toFixed(2)}`;
  document.querySelector('[data-patient="upcoming"]').textContent =
    patientProfile.upcomingAppointment;
}

function renderTabContent(tab) {
  const container = document.querySelector("#tabContent");
  if (!container) return;

  switch (tab) {
    case "appointments":
      container.innerHTML = `
        <div class="space-y-4">
          ${tabData.appointments
            .map(
              (item) => `
            <div class="card p-4 flex flex-col gap-2" data-transition="fade">
              <div class="flex items-center justify-between">
                <p class="text-sm font-semibold text-slate-700">${item.date}</p>
                <span class="badge ${
                  item.status === "Scheduled"
                    ? "bg-sky-100 text-sky-700"
                    : "bg-emerald-100 text-emerald-700"
                }">${item.status}</span>
              </div>
              <p class="text-sm text-slate-500">Doctor: ${item.doctor}</p>
              <div class="flex items-center justify-between">
                <p class="text-sm text-slate-500">Doctor Fee Status:</p>
                <span class="badge badge-pill ${
                  item.doctorFeePaid
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-rose-100 text-rose-700"
                }">${item.doctorFeePaid ? "Paid" : "Unpaid"}</span>
              </div>
              <button class="btn-primary text-xs self-start" data-id="${
                item.id
              }">${item.doctorFeePaid ? "View Receipt" : "Mark Paid"}</button>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      break;
    case "prescriptions":
      container.innerHTML = `
        <div class="space-y-3">
          ${tabData.prescriptions
            .map(
              (item) => `
            <div class="card p-4 flex items-center justify-between" data-transition="fade">
              <div>
                <p class="text-sm font-semibold text-slate-700">${item.date}</p>
                <p class="text-sm text-slate-500">Doctor: ${item.doctor}</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="badge ${
                  item.status === "Dispensed"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-sky-100 text-sky-700"
                }">${item.status}</span>
                <a href="prescription-detail.html?id=${
                  item.id
                }" class="btn-secondary text-xs">View</a>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      break;
    case "lab-orders":
      container.innerHTML = `
        <div class="space-y-3">
          ${tabData.labOrders
            .map(
              (item) => `
            <div class="card p-4 flex items-center justify-between" data-transition="fade">
              <div>
                <p class="text-sm font-semibold text-slate-700">${item.date}</p>
                <p class="text-sm text-slate-500">Doctor: ${item.doctor}</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="badge ${
                  item.status === "Results Pending"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-sky-100 text-sky-700"
                }">${item.status}</span>
                <a href="lab-order-detail.html?id=${
                  item.id
                }" class="btn-secondary text-xs">View</a>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      break;
    case "operations":
      container.innerHTML =
        '<p class="text-sm text-slate-500">No operations scheduled.</p>';
      break;
    case "billing":
      container.innerHTML = `
        <div class="space-y-3">
          ${tabData.billing
            .map(
              (item) => `
            <div class="card p-4 flex items-center justify-between" data-transition="fade">
              <div>
                <p class="text-sm font-semibold text-slate-700">${
                  item.invoiceNumber
                }</p>
                <p class="text-sm text-slate-500">${item.date}</p>
              </div>
              <div class="flex items-center gap-3">
                <p class="text-sm font-semibold text-slate-700">$${item.amount.toFixed(
                  2
                )}</p>
                <span class="badge ${
                  item.status === "Paid"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-rose-100 text-rose-700"
                }">${item.status}</span>
                <a href="invoice-detail.html?id=${
                  item.invoiceNumber
                }" class="btn-secondary text-xs">View</a>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      break;
    case "notes":
      container.innerHTML = `
        <div class="space-y-4">
          ${tabData.notes
            .map(
              (item) => `
            <article class="card p-4 space-y-2" data-transition="fade">
              <header class="flex items-center justify-between">
                <p class="text-sm font-semibold text-slate-700">${item.author}</p>
                <p class="text-xs text-slate-400">${item.createdAt}</p>
              </header>
              <p class="text-sm text-slate-600">${item.content}</p>
            </article>
          `
            )
            .join("")}
        </div>
      `;
      break;
    default:
      container.innerHTML =
        '<p class="text-sm text-slate-500">Select a tab to view details.</p>';
  }
}

function initTabs() {
  const tabs = document.querySelectorAll("[data-tab]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((el) =>
        el.classList.remove("bg-primary-50", "text-primary-600")
      );
      tab.classList.add("bg-primary-50", "text-primary-600");
      renderTabContent(tab.dataset.tab);
    });
  });

  const defaultTab = document.querySelector("[data-tab].is-active");
  renderTabContent(defaultTab?.dataset.tab || "appointments");
}

export function initPatientDetail() {
  renderProfile();
  initTabs();
}
