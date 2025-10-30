import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm";

const sampleOperations = [
  {
    id: 1,
    patient: "Sarah Connor",
    surgeon: "Dr. Elaine Rivers",
    operationName: "Laparoscopic Surgery",
    date: dayjs().subtract(20, "day").format("MMM D, YYYY"),
    status: "Completed",
    diagnosis: "Endometriosis",
  },
  {
    id: 2,
    patient: "Maria Lopez",
    surgeon: "Dr. Priya Patel",
    operationName: "Diagnostic Hysteroscopy",
    date: dayjs().add(12, "day").format("MMM D, YYYY"),
    status: "Scheduled",
    diagnosis: "Irregular Bleeding",
  },
];

function renderOperations(rows) {
  const tableBody = document.querySelector("#operationsTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = rows
    .map(
      (op) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm font-medium text-slate-700">${
          op.patient
        }</td>
        <td class="px-4 py-3 text-sm text-slate-500">${op.surgeon}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${op.operationName}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${op.date}</td>
        <td class="px-4 py-3 text-sm">
          <span class="badge ${
            op.status === "Completed"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-sky-100 text-sky-700"
          }">${op.status}</span>
        </td>
        <td class="px-4 py-3 text-sm text-slate-500">${op.diagnosis}</td>
        <td class="px-4 py-3">
          <div class="flex items-center gap-2">
            <a class="btn-secondary text-xs" href="operation-detail.html?id=${
              op.id
            }">View</a>
            <button class="btn-primary text-xs" data-id="${
              op.id
            }">Update</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function initModal() {
  const modal = document.querySelector("#operationModal");
  const trigger = document.querySelector("#scheduleOperation");
  const closeBtn = modal?.querySelector('[data-action="close-modal"]');

  trigger?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    modal?.querySelector(".modal-content")?.classList.add("modal-enter");
  });

  closeBtn?.addEventListener("click", () => {
    modal?.classList.add("hidden");
  });
}

export function initOperations() {
  renderOperations(sampleOperations);
  initModal();
}
