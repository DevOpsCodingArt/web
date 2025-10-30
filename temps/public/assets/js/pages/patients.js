import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm";

const samplePatients = [
  {
    id: 1,
    name: "Sarah Connor",
    dob: "1986-04-12",
    phone: "+1 (502) 123-4567",
    email: "sarah.connor@example.com",
    lastAppointment: dayjs().subtract(12, "day").format("MMM D, YYYY"),
  },
  {
    id: 2,
    name: "Maria Lopez",
    dob: "1990-11-03",
    phone: "+1 (312) 555-9012",
    email: "maria.lopez@example.com",
    lastAppointment: dayjs().subtract(3, "day").format("MMM D, YYYY"),
  },
  {
    id: 3,
    name: "Janice Lee",
    dob: "1982-07-21",
    phone: "+1 (404) 222-1100",
    email: "janice.lee@example.com",
    lastAppointment: dayjs().subtract(25, "day").format("MMM D, YYYY"),
  },
];

function renderPatients(rows) {
  const tableBody = document.querySelector("#patientsTable tbody");
  const totalCount = document.querySelector("#patientsCount");
  if (!tableBody) return;

  tableBody.innerHTML = rows
    .map(
      (patient) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm font-medium text-slate-700">${
          patient.name
        }</td>
        <td class="px-4 py-3 text-sm text-slate-500">${dayjs(
          patient.dob
        ).format("MMM D, YYYY")}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${patient.phone}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${patient.email}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${
          patient.lastAppointment
        }</td>
        <td class="px-4 py-3">
          <div class="flex items-center gap-2">
            <a class="btn-secondary text-xs" href="patient-detail.html?id=${
              patient.id
            }">Details</a>
            <button class="btn-primary text-xs" data-action="edit" data-id="${
              patient.id
            }">Edit</button>
            <button class="btn-danger text-xs" data-action="delete" data-id="${
              patient.id
            }">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");

  if (totalCount) {
    totalCount.textContent = rows.length;
  }
}

function initSearch() {
  const searchInput = document.querySelector("#patientsSearch");
  if (!searchInput) return;

  searchInput.addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase();
    const filtered = samplePatients.filter(
      (patient) =>
        patient.name.toLowerCase().includes(query) ||
        patient.email.toLowerCase().includes(query) ||
        patient.phone.toLowerCase().includes(query)
    );
    renderPatients(filtered);
  });
}

function initModals() {
  const modal = document.querySelector("#patientModal");
  const closeBtn = modal?.querySelector('[data-action="close-modal"]');
  const trigger = document.querySelector("#addPatient");

  trigger?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    modal?.querySelector(".modal-content")?.classList.add("modal-enter");
  });

  closeBtn?.addEventListener("click", () => {
    modal?.classList.add("hidden");
  });
}

export function initPatients() {
  renderPatients(samplePatients);
  initSearch();
  initModals();
}
