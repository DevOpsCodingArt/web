const sections = {
  clinicInfo: {
    description:
      "Update clinic name, branding, contact details, and business hours.",
    fields: ["Clinic Name", "Phone", "Email", "Address", "Business Hours"],
  },
  userManagement: {
    description: "Invite new users, update roles, and deactivate accounts.",
    fields: ["Invite User", "Assign Role", "Reset Password"],
  },
  catalogs: {
    description: "Manage services and medical items catalog.",
    fields: ["Add Service", "Update Pricing", "Remove Item"],
  },
  doctors: {
    description: "Maintain doctor profiles, specialties, and availability.",
    fields: ["Add Doctor", "Set Speciality", "Update Schedule"],
  },
};

function renderTabs() {
  const tabButtons = document.querySelectorAll("[data-settings-tab]");
  const container = document.querySelector("#settingsPanel");
  if (!container) return;

  function renderSection(key) {
    const section = sections[key];
    container.innerHTML = `
      <div class="space-y-6" data-transition="fade">
        <p class="text-sm text-slate-600">${section.description}</p>
        <div class="grid gap-4 sm:grid-cols-2">
          ${section.fields
            .map(
              (field) => `
            <div class="card p-4 space-y-2">
              <p class="text-sm font-semibold text-slate-700">${field}</p>
              <p class="text-xs text-slate-500">Configure ${field.toLowerCase()} for the clinic.</p>
              <button class="btn-primary text-xs">Manage</button>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.settingsTab;
      tabButtons.forEach((tab) =>
        tab.classList.remove("bg-primary-50", "text-primary-600")
      );
      button.classList.add("bg-primary-50", "text-primary-600");
      renderSection(target);
    });
  });

  const defaultTab = document.querySelector("[data-settings-tab].is-active");
  renderSection(defaultTab?.dataset.settingsTab || "clinicInfo");
}

export function initSettings() {
  renderTabs();
}
