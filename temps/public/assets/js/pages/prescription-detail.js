const samplePrescription = {
  id: 1,
  patient: "Sarah Connor",
  doctor: "Dr. Elaine Rivers",
  status: "Dispensed",
  createdAt: "Oct 9, 2025",
  items: [
    {
      name: "Prenatal Vitamins",
      quantity: 30,
      dosage: "1 tablet daily",
      instructions: "Take with breakfast",
    },
    {
      name: "Iron Supplement",
      quantity: 30,
      dosage: "1 capsule daily",
      instructions: "Take before sleep",
    },
  ],
};

function renderPrescription() {
  document.querySelector('[data-prescription="patient"]').textContent =
    samplePrescription.patient;
  document.querySelector('[data-prescription="doctor"]').textContent =
    samplePrescription.doctor;
  document.querySelector('[data-prescription="status"]').textContent =
    samplePrescription.status;
  document.querySelector('[data-prescription="created" ]').textContent =
    samplePrescription.createdAt;

  const statusBadge = document.querySelector('[data-prescription="status"]');
  statusBadge.classList.add(
    "badge",
    samplePrescription.status === "Dispensed"
      ? "bg-emerald-100"
      : "bg-amber-100",
    samplePrescription.status === "Dispensed"
      ? "text-emerald-700"
      : "text-amber-700"
  );

  const tableBody = document.querySelector("#prescriptionItems tbody");
  tableBody.innerHTML = samplePrescription.items
    .map(
      (item) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm font-medium text-slate-700">${item.name}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${item.quantity}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${item.dosage}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${item.instructions}</td>
      </tr>
    `
    )
    .join("");
}

export function initPrescriptionDetail() {
  renderPrescription();
}
