import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm";

const sampleLabOrders = [
  {
    id: 1,
    patient: "Sarah Connor",
    doctor: "Dr. Priya Patel",
    orderDate: dayjs().subtract(8, "day").format("MMM D, YYYY"),
    status: "Results Pending",
    totalTests: 3,
  },
  {
    id: 2,
    patient: "Maria Lopez",
    doctor: "Dr. Hannah Greene",
    orderDate: dayjs().subtract(3, "day").format("MMM D, YYYY"),
    status: "Completed",
    totalTests: 1,
  },
];

function renderLabOrders(rows) {
  const tableBody = document.querySelector("#labOrdersTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = rows
    .map(
      (order) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm font-medium text-slate-700">${
          order.patient
        }</td>
        <td class="px-4 py-3 text-sm text-slate-500">${order.doctor}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${order.orderDate}</td>
        <td class="px-4 py-3 text-sm">
          <span class="badge ${
            order.status === "Completed"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }">${order.status}</span>
        </td>
        <td class="px-4 py-3 text-sm text-slate-500">${order.totalTests}</td>
        <td class="px-4 py-3">
          <div class="flex items-center gap-2">
            <a class="btn-secondary text-xs" href="lab-order-detail.html?id=${
              order.id
            }">View</a>
            <button class="btn-primary text-xs" data-id="${
              order.id
            }">Update</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function initModal() {
  const modal = document.querySelector("#labOrderModal");
  const trigger = document.querySelector("#createLabOrder");
  const closeBtn = modal?.querySelector('[data-action="close-modal"]');

  trigger?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    modal?.querySelector(".modal-content")?.classList.add("modal-enter");
  });

  closeBtn?.addEventListener("click", () => {
    modal?.classList.add("hidden");
  });
}

export function initLabOrders() {
  renderLabOrders(sampleLabOrders);
  initModal();
}
