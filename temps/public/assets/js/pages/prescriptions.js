import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm";

const samplePrescriptions = [
  {
    id: 1,
    patient: "Sarah Connor",
    doctor: "Dr. Elaine Rivers",
    date: dayjs().subtract(12, "day").format("MMM D, YYYY"),
    status: "Dispensed",
    totalItems: 3,
  },
  {
    id: 2,
    patient: "Maria Lopez",
    doctor: "Dr. Hannah Greene",
    date: dayjs().subtract(4, "day").format("MMM D, YYYY"),
    status: "Pending",
    totalItems: 2,
  },
];

function renderPrescriptions(rows) {
  const tableBody = document.querySelector("#prescriptionsTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = rows
    .map(
      (item) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm font-medium text-slate-700">${
          item.patient
        }</td>
        <td class="px-4 py-3 text-sm text-slate-500">${item.doctor}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${item.date}</td>
        <td class="px-4 py-3 text-sm">
          <span class="badge ${
            item.status === "Dispensed"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }">${item.status}</span>
        </td>
        <td class="px-4 py-3 text-sm text-slate-500">${item.totalItems}</td>
        <td class="px-4 py-3">
          <div class="flex items-center gap-2">
            <a class="btn-secondary text-xs" href="prescription-detail.html?id=${
              item.id
            }">View</a>
            <button class="btn-primary text-xs" data-id="${
              item.id
            }">Edit</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function initFilters() {
  const statusFilter = document.querySelector("#filterPrescriptionStatus");
  statusFilter?.addEventListener("change", (event) => {
    const value = event.target.value;
    const filtered =
      value === "all"
        ? samplePrescriptions
        : samplePrescriptions.filter((item) => item.status === value);
    renderPrescriptions(filtered);
  });
}

function initModal() {
  const modal = document.querySelector("#prescriptionModal");
  const trigger = document.querySelector("#createPrescription");
  const closeBtn = modal?.querySelector('[data-action="close-modal"]');

  trigger?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    modal?.querySelector(".modal-content")?.classList.add("modal-enter");
  });

  closeBtn?.addEventListener("click", () => {
    modal?.classList.add("hidden");
  });
}

export function initPrescriptions() {
  renderPrescriptions(samplePrescriptions);
  initFilters();
  initModal();
}
