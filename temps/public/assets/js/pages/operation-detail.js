const sampleOperation = {
  id: 1,
  patient: "Sarah Connor",
  surgeon: "Dr. Elaine Rivers",
  operationName: "Laparoscopic Surgery",
  diagnosis: "Endometriosis",
  status: "Completed",
  scheduledDate: "Oct 1, 2025",
  performedDate: "Oct 1, 2025",
  notes:
    "Procedure completed without complications. Recommend follow-up in 2 weeks.",
};

function renderOperation() {
  document.querySelector('[data-operation="patient"]').textContent =
    sampleOperation.patient;
  document.querySelector('[data-operation="surgeon"]').textContent =
    sampleOperation.surgeon;
  document.querySelector('[data-operation="name"]').textContent =
    sampleOperation.operationName;
  document.querySelector('[data-operation="diagnosis"]').textContent =
    sampleOperation.diagnosis;

  const statusBadge = document.querySelector('[data-operation="status"]');
  statusBadge.textContent = sampleOperation.status;
  statusBadge.classList.add(
    "badge",
    sampleOperation.status === "Completed" ? "bg-emerald-100" : "bg-sky-100",
    sampleOperation.status === "Completed" ? "text-emerald-700" : "text-sky-700"
  );

  document.querySelector('[data-operation="scheduled-date"]').textContent =
    sampleOperation.scheduledDate;
  document.querySelector('[data-operation="performed-date"]').textContent =
    sampleOperation.performedDate;
  document.querySelector('[data-operation="notes"]').textContent =
    sampleOperation.notes;
}

export function initOperationDetail() {
  renderOperation();
}
