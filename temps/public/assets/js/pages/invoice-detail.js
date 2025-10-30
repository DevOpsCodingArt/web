const sampleInvoice = {
  number: "INV-2045",
  patient: "Sarah Connor",
  issuedDate: "Oct 3, 2025",
  dueDate: "Oct 16, 2025",
  totalAmount: 420,
  balanceDue: 285,
  status: "Overdue",
  lineItems: [
    { description: "Prenatal Consultation", quantity: 1, unitPrice: 150 },
    { description: "Ultrasound", quantity: 1, unitPrice: 180 },
    { description: "Lab Tests", quantity: 1, unitPrice: 90 },
  ],
  payments: [
    {
      date: "Oct 7, 2025",
      amount: 135,
      method: "Credit Card",
      transactionId: "TXN-8832",
      receivedBy: "Reception - Maya",
    },
  ],
};

function renderInvoice() {
  document.querySelector('[data-invoice="number"]').textContent =
    sampleInvoice.number;
  document.querySelector('[data-invoice="patient"]').textContent =
    sampleInvoice.patient;
  document.querySelector('[data-invoice="issued-date"]').textContent =
    sampleInvoice.issuedDate;
  document.querySelector('[data-invoice="due-date"]').textContent =
    sampleInvoice.dueDate;
  document.querySelector(
    '[data-invoice="total"]'
  ).textContent = `$${sampleInvoice.totalAmount.toFixed(2)}`;
  document.querySelector(
    '[data-invoice="balance"]'
  ).textContent = `$${sampleInvoice.balanceDue.toFixed(2)}`;

  const statusBadge = document.querySelector('[data-invoice="status"]');
  statusBadge.textContent = sampleInvoice.status;
  statusBadge.classList.add(
    "badge",
    sampleInvoice.status === "Paid" ? "bg-emerald-100" : "bg-rose-100",
    sampleInvoice.status === "Paid" ? "text-emerald-700" : "text-rose-700",
    sampleInvoice.status === "Overdue" ? "animate-pulse" : ""
  );

  const itemsBody = document.querySelector("#invoiceLineItems tbody");
  itemsBody.innerHTML = sampleInvoice.lineItems
    .map(
      (item) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm text-slate-500">${item.description}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${item.quantity}</td>
        <td class="px-4 py-3 text-sm text-slate-500">$${item.unitPrice.toFixed(
          2
        )}</td>
        <td class="px-4 py-3 text-sm font-semibold text-slate-700">$${(
          item.quantity * item.unitPrice
        ).toFixed(2)}</td>
      </tr>
    `
    )
    .join("");

  const paymentsBody = document.querySelector("#paymentsTable tbody");
  paymentsBody.innerHTML = sampleInvoice.payments
    .map(
      (payment) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm text-slate-500">${payment.date}</td>
        <td class="px-4 py-3 text-sm text-slate-500">$${payment.amount.toFixed(
          2
        )}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${payment.method}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${
          payment.transactionId
        }</td>
        <td class="px-4 py-3 text-sm text-slate-500">${payment.receivedBy}</td>
      </tr>
    `
    )
    .join("");
}

function initModal() {
  const modal = document.querySelector("#paymentModal");
  const trigger = document.querySelector("#recordPayment");
  const closeBtn = modal?.querySelector('[data-action="close-modal"]');

  trigger?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    modal?.querySelector(".modal-content")?.classList.add("modal-enter");
  });

  closeBtn?.addEventListener("click", () => {
    modal?.classList.add("hidden");
  });
}

export function initInvoiceDetail() {
  renderInvoice();
  initModal();
}
