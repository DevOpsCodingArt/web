const sampleLabOrder = {
  id: 1,
  patient: "Sarah Connor",
  doctor: "Dr. Priya Patel",
  orderDate: "Oct 13, 2025",
  status: "Results Pending",
  tests: [
    {
      name: "Hormone Panel",
      price: 180,
      resultValue: null,
      unit: "ng/mL",
      referenceRange: "5 - 35",
      resultDate: null,
    },
    {
      name: "Blood Count",
      price: 120,
      resultValue: "Normal",
      unit: "",
      referenceRange: "N/A",
      resultDate: "Oct 14, 2025",
    },
  ],
};

function renderLabOrder() {
  document.querySelector('[data-lab="patient"]').textContent =
    sampleLabOrder.patient;
  document.querySelector('[data-lab="doctor"]').textContent =
    sampleLabOrder.doctor;
  document.querySelector('[data-lab="order-date"]').textContent =
    sampleLabOrder.orderDate;
  const statusBadge = document.querySelector('[data-lab="status"]');
  statusBadge.textContent = sampleLabOrder.status;
  statusBadge.classList.add(
    "badge",
    sampleLabOrder.status === "Results Pending"
      ? "bg-amber-100"
      : "bg-emerald-100",
    sampleLabOrder.status === "Results Pending"
      ? "text-amber-700"
      : "text-emerald-700"
  );

  const tableBody = document.querySelector("#labOrderDetails tbody");
  tableBody.innerHTML = sampleLabOrder.tests
    .map(
      (test) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm font-medium text-slate-700">${
          test.name
        }</td>
        <td class="px-4 py-3 text-sm text-slate-500">$${test.price.toFixed(
          2
        )}</td>
  <td class="px-4 py-3 text-sm text-slate-500">${
    test.resultValue
      ? test.resultValue
      : '<span class="text-slate-400 italic">Pending</span>'
  }</td>
        <td class="px-4 py-3 text-sm text-slate-500">${test.unit}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${test.referenceRange}</td>
  <td class="px-4 py-3 text-sm text-slate-500">${
    test.resultDate
      ? test.resultDate
      : '<span class="text-slate-400 italic">Pending</span>'
  }</td>
      </tr>
    `
    )
    .join("");
}

export function initLabOrderDetail() {
  renderLabOrder();
}
