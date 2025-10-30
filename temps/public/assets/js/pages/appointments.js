import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm";

const sampleAppointments = [
  {
    id: 1,
    date: dayjs().format("YYYY-MM-DD"),
    time: "09:30",
    doctor: "Dr. Elaine Rivers",
    patient: "Sarah Connor",
    status: "Scheduled",
    reason: "Prenatal Checkup",
  },
  {
    id: 2,
    date: dayjs().add(1, "day").format("YYYY-MM-DD"),
    time: "11:00",
    doctor: "Dr. Priya Patel",
    patient: "Maria Lopez",
    status: "Completed",
    reason: "Ultrasound Review",
  },
  {
    id: 3,
    date: dayjs().subtract(1, "day").format("YYYY-MM-DD"),
    time: "15:45",
    doctor: "Dr. Hannah Greene",
    patient: "Janice Lee",
    status: "Cancelled",
    reason: "Follow-up",
  },
];

function renderAppointments(rows) {
  const tableBody = document.querySelector("#appointmentsTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = rows
    .map(
      (appt) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="px-4 py-3 text-sm text-slate-500">${dayjs(appt.date).format(
          "MMM D, YYYY"
        )}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${dayjs(
          `${appt.date} ${appt.time}`
        ).format("h:mm A")}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${appt.doctor}</td>
        <td class="px-4 py-3 text-sm text-slate-500">${appt.patient}</td>
        <td class="px-4 py-3 text-sm">
          <span class="badge ${
            appt.status === "Completed"
              ? "bg-emerald-100 text-emerald-700"
              : appt.status === "Cancelled"
              ? "bg-rose-100 text-rose-700"
              : "bg-sky-100 text-sky-700"
          }">${appt.status}</span>
        </td>
        <td class="px-4 py-3 text-sm text-slate-500">${appt.reason}</td>
        <td class="px-4 py-3">
          <div class="flex items-center gap-2">
            <button class="btn-secondary text-xs" data-action="view" data-id="${
              appt.id
            }">View</button>
            <button class="btn-primary text-xs" data-action="edit" data-id="${
              appt.id
            }">Edit</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function initFilters() {
  const doctorFilter = document.querySelector("#filterDoctor");
  const statusFilter = document.querySelector("#filterStatus");

  function applyFilters() {
    const doctorValue = doctorFilter?.value || "all";
    const statusValue = statusFilter?.value || "all";

    const filtered = sampleAppointments.filter((appt) => {
      const doctorMatches =
        doctorValue === "all" || appt.doctor === doctorValue;
      const statusMatches =
        statusValue === "all" || appt.status === statusValue;
      return doctorMatches && statusMatches;
    });

    renderAppointments(filtered);
  }

  doctorFilter?.addEventListener("change", applyFilters);
  statusFilter?.addEventListener("change", applyFilters);

  applyFilters();
}

function initModal() {
  const modal = document.querySelector("#appointmentModal");
  const trigger = document.querySelector("#bookAppointment");
  const closeBtn = modal?.querySelector('[data-action="close-modal"]');

  trigger?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    modal?.querySelector(".modal-content")?.classList.add("modal-enter");
  });

  closeBtn?.addEventListener("click", () => {
    modal?.classList.add("hidden");
  });
}

export function initAppointments() {
  renderAppointments(sampleAppointments);
  initFilters();
  initModal();
}
