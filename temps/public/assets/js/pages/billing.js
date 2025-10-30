import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm";

const sampleInvoices = [
  {
    number: "INV-2045",
    patient: "Sarah Connor",
    date: dayjs().subtract(18, "day").format("MMM D, YYYY"),
    dueDate: dayjs().subtract(5, "day").format("MMM D, YYYY"),
    totalAmount: 420,
    amountPaid: 135,
    balanceDue: 285,
    status: "Overdue",
  },
  {
    number: "INV-2088",
    patient: "Maria Lopez",
    date: dayjs().subtract(8, "day").format("MMM D, YYYY"),
    dueDate: dayjs().add(5, "day").format("MMM D, YYYY"),
    totalAmount: 180,
    amountPaid: 180,
    balanceDue: 0,
    status: "Paid",
  },
];

function renderInvoices(rows) {
  const tableBody = document.querySelector("#billingTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = rows
    .map(
      (invoice) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm font-semibold text-slate-700">${
          invoice.number
        }</td>
        <td class="px-4 py-3 text-sm text-slate-500">${invoice.patient}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${invoice.date}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${invoice.dueDate}</td>
        <td class="px-4 py-3 text-sm text-slate-500">$${invoice.totalAmount.toFixed(
          2
        )}</td>
        <td class="px-4 py-3 text-sm text-slate-500">$${invoice.amountPaid.toFixed(
          2
        )}</td>
        <td class="px-4 py-3 text-sm font-semibold text-slate-700">$${invoice.balanceDue.toFixed(
          2
        )}</td>
        <td class="px-4 py-3 text-sm">
          <span class="badge ${
            invoice.status === "Paid"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-rose-100 text-rose-700 animate-pulse"
          }">${invoice.status}</span>
        </td>
        <td class="px-4 py-3">
          <div class="flex items-center gap-2">
            <a class="btn-secondary text-xs" href="invoice-detail.html?id=${
              invoice.number
            }">View</a>
            <button class="btn-primary text-xs" data-id="${
              invoice.number
            }">Record Payment</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderSummary() {
  const totalOutstanding = sampleInvoices.reduce(
    (sum, invoice) => sum + invoice.balanceDue,
    0
  );
  const overdueCount = sampleInvoices.filter(
    (invoice) => invoice.status === "Overdue"
  ).length;
  const totalOutstandingElement = document.querySelector(
    '[data-billing="total-outstanding"]'
  );
  const overdueElement = document.querySelector(
    '[data-billing="overdue-count"]'
  );

  if (totalOutstandingElement) {
    totalOutstandingElement.textContent = `$${totalOutstanding.toFixed(2)}`;
  }
  if (overdueElement) {
    overdueElement.textContent = `${overdueCount}`;
  }
}

function initModal() {
  const modal = document.querySelector("#invoiceModal");
  const trigger = document.querySelector("#createInvoice");
  const closeBtn = modal?.querySelector('[data-action="close-modal"]');

  trigger?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    modal?.querySelector(".modal-content")?.classList.add("modal-enter");
  });

  closeBtn?.addEventListener("click", () => {
    modal?.classList.add("hidden");
  });
}

export function initBilling() {
  renderInvoices(sampleInvoices);
  renderSummary();
  initModal();
}
