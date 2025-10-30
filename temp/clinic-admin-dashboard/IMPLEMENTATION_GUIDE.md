# Implementation Checklist & Template

Use this guide to quickly implement the remaining modules following the patterns established in Dashboard and Patients.

## Completed Modules ✅

- [x] **Dashboard** - Stats, charts, recent appointments
- [x] **Patients** - List, search, CRUD operations
- [x] **Appointments** - List, filters, booking modal

## To-Do Modules

### Prescriptions Module

**Files to Create:**

- [ ] `public/pages/prescriptions.html`
- [ ] `public/pages/prescription-detail.html`
- [ ] `public/js/prescriptions.js`
- [ ] `public/js/prescription-detail.js`

**Features:**

- [ ] List all prescriptions with search/filter
- [ ] Create new prescription (modal)
- [ ] View prescription details
- [ ] Display prescription items
- [ ] Edit prescription
- [ ] Mark as dispensed
- [ ] Print prescription

**Database Tables:** `prescriptions`, `prescription_items`

**Template:**

```javascript
class PrescriptionsPage {
  async init() {
    await this.loadPrescriptions();
    this.setupEventListeners();
  }

  async loadPrescriptions() {
    this.prescriptions = await apiClient.request("/prescriptions");
    this.renderTable();
  }

  renderTable() {
    // Similar to PatientsPage.renderTable()
  }
}
```

---

### Lab Orders Module

**Files to Create:**

- [ ] `public/pages/lab-orders.html`
- [ ] `public/pages/lab-order-detail.html`
- [ ] `public/js/lab-orders.js`
- [ ] `public/js/lab-order-detail.js`

**Features:**

- [ ] List all lab orders
- [ ] Create new lab order
- [ ] View order details and tests
- [ ] Upload test results (file upload)
- [ ] Display results with reference ranges
- [ ] Mark as completed
- [ ] Filter by status, doctor, date

**Database Tables:** `lab_orders`, `lab_order_details`, `services_catalog`

**Key Fields:**

- Patient name
- Doctor name
- Order date
- Tests ordered
- Results (result_value, unit, reference_range)
- Status (Pending, Results Pending, Completed)

---

### Operations Module

**Files to Create:**

- [ ] `public/pages/operations.html`
- [ ] `public/pages/operation-detail.html`
- [ ] `public/js/operations.js`
- [ ] `public/js/operation-detail.js`

**Features:**

- [ ] List all operations/surgeries
- [ ] Schedule new operation (modal)
- [ ] View operation details
- [ ] Edit operation details
- [ ] Mark as performed/cancelled
- [ ] Track surgeon and diagnosis
- [ ] Filter by status, date, surgeon

**Database Tables:** `operations`, `services_catalog`

**Key Fields:**

- Patient name
- Surgeon name
- Operation name (from services_catalog)
- Scheduled date/time
- Actual date/time (nullable)
- Status (Scheduled, Performed, Cancelled)
- Diagnosis

---

### Billing Module

**Files to Create:**

- [ ] `public/pages/billing.html`
- [ ] `public/pages/invoice-detail.html`
- [ ] `public/js/billing.js`
- [ ] `public/js/invoice-detail.js`

**Features:**

- [ ] List all invoices with search/filter
- [ ] Create new invoice
- [ ] View invoice details
- [ ] Display line items
- [ ] Show payment history
- [ ] Record new payment (modal)
- [ ] Print invoice
- [ ] Email invoice
- [ ] Summary stats (total outstanding, overdue count)
- [ ] Filter by status, date, patient

**Database Tables:** `invoices`, `invoice_line_items`, `payments`

**Status Badges:**

- Paid (green)
- Unpaid (red)
- Partially Paid (yellow)
- Overdue (pulse animation)

**Key Fields:**

- Invoice number
- Patient name
- Issue date
- Due date
- Amount
- Amount paid
- Balance due
- Status

---

### Reports Module

**Files to Create:**

- [ ] `public/pages/reports.html`
- [ ] `public/js/reports.js`

**Features:**

- [ ] Tab navigation (Financial, Operational, Clinical)
- [ ] Financial Reports:
  - [ ] Revenue by month (line chart)
  - [ ] Outstanding invoices
  - [ ] Collections summary
- [ ] Operational Reports:
  - [ ] Appointments trend
  - [ ] No-show rate
  - [ ] Doctor performance
- [ ] Clinical Reports:
  - [ ] Operations by type
  - [ ] Patient demographics
  - [ ] Procedure statistics
- [ ] Date range filters
- [ ] Export to PDF/CSV

**Charts:**

- Line chart (revenue trends)
- Bar chart (appointments by doctor)
- Pie chart (operation types)

---

### Settings Module

**Files to Create:**

- [ ] `public/pages/settings.html`
- [ ] `public/js/settings.js`

**Features:**

- [ ] Tab navigation:
  - [ ] Clinic Information
  - [ ] User Management
  - [ ] Doctor Management
  - [ ] Catalogs (Services & Medical Items)
- [ ] Clinic Info:
  - [ ] Name, address, phone
  - [ ] Email, hours
- [ ] User Management:
  - [ ] List all users
  - [ ] Create/edit/delete users
  - [ ] Role assignment
- [ ] Doctor Management:
  - [ ] List doctors
  - [ ] Add/edit/delete doctors
  - [ ] Specialization
  - [ ] Availability
- [ ] Catalogs:
  - [ ] Services list (CRUD)
  - [ ] Medical items list (CRUD)

---

### Patient Detail Module

**Files to Create:**

- [ ] `public/pages/patients-detail.html`
- [ ] `public/js/patients-detail.js`

**Features:**

- [ ] Display patient profile
- [ ] Tab navigation:
  - [ ] Overview (personal info, contact)
  - [ ] Appointments (filtered by patient)
  - [ ] Prescriptions (filtered by patient)
  - [ ] Lab Orders (filtered by patient)
  - [ ] Operations (filtered by patient)
  - [ ] Billing (invoices for patient)
  - [ ] Notes (clinical notes)
- [ ] Quick stats:
  - [ ] Total visits
  - [ ] Outstanding balance
  - [ ] Last appointment
  - [ ] Doctor fee status (paid/unpaid badge)
- [ ] Mark doctor fee as paid

---

## Implementation Guide

### Step-by-Step Process

1. **Create HTML File**

   - Copy structure from existing page (patients.html)
   - Update title, header, navigation highlighting
   - Create appropriate form modals
   - Update sidebar active state

2. **Create JS File**

   - Define main class (e.g., `PrescriptionsPage`)
   - Implement `loadData()` method
   - Implement `renderTable()` method
   - Add CRUD operations (create, update, delete)
   - Add event listeners
   - Add filter/search logic

3. **Add API Route** (if needed)

   - Edit `routes/api.js`
   - Add GET, POST, PUT, DELETE endpoints
   - Use Supabase queries
   - Handle errors

4. **Add Server Route**

   - Edit `server.js`
   - Add route that serves HTML page

5. **Test**
   - Load page in browser
   - Test all CRUD operations
   - Check animations
   - Test mobile responsiveness
   - Verify API calls in DevTools

### Code Template

**HTML Page Template:**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Module - Clinic Admin</title>
    <link rel="stylesheet" href="/css/styles.css" />
  </head>
  <body>
    <!-- Sidebar (copy from dashboard.html) -->
    <!-- TopBar (copy from dashboard.html) -->
    <!-- Main Content Area -->
    <main class="flex-1 overflow-y-auto">
      <div class="p-4 sm:p-6 lg:p-8 animate-fade-in">
        <!-- Header with title and action button -->
        <!-- Filters card -->
        <!-- Data table -->
      </div>
    </main>

    <script src="/js/utils.js"></script>
    <script src="/js/module.js"></script>
  </body>
</html>
```

**JavaScript Template:**

```javascript
class ModulePage {
  constructor() {
    this.data = [];
    this.filteredData = [];
    this.init();
  }

  async init() {
    try {
      await this.loadData();
      this.setupEventListeners();
    } catch (error) {
      console.error("Error:", error);
      UIUtils.showError("Failed to load data");
    }
  }

  async loadData() {
    this.data = await apiClient.request("/endpoint");
    this.filteredData = [...this.data];
    this.renderTable();
  }

  renderTable() {
    const table = document.getElementById("dataTable");
    table.innerHTML = "";

    if (this.filteredData.length === 0) {
      table.innerHTML =
        '<tr><td colspan="6" class="text-center py-8">No data found</td></tr>';
      return;
    }

    this.filteredData.forEach((item, index) => {
      const row = document.createElement("tr");
      row.className = "hover:bg-gray-50 animate-fade-in";
      row.style.animationDelay = `${index * 50}ms`;
      row.innerHTML = `
        <td class="table-td">${item.field1}</td>
        <td class="table-td">${item.field2}</td>
        <td class="table-td">
          <button class="btn btn-sm btn-primary edit-btn" data-id="${item.id}">Edit</button>
          <button class="btn btn-sm btn-danger delete-btn" data-id="${item.id}">Delete</button>
        </td>
      `;
      table.appendChild(row);
    });

    this.attachRowListeners();
  }

  attachRowListeners() {
    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.dataset.id;
        this.showEditModal(id);
      });
    });

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.dataset.id;
        this.showDeleteConfirm(id);
      });
    });
  }

  setupEventListeners() {
    // Setup all event listeners
  }

  showEditModal(id) {
    // Implement modal
  }

  async deleteItem(id) {
    // Implement deletion
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new ModulePage();
});
```

---

## Priority Order

**High Priority (Core Features):**

1. Prescriptions (doctors need this)
2. Billing (financial critical)
3. Lab Orders (patient care)

**Medium Priority:** 4. Operations (scheduling) 5. Patient Detail (comprehensive view)

**Lower Priority (Administrative):** 6. Reports (analytics) 7. Settings (configuration)

---

## Testing Checklist

For each module, verify:

- [ ] Page loads without errors
- [ ] Data displays correctly
- [ ] Create button opens modal
- [ ] Create form submits and refreshes table
- [ ] Edit button opens pre-filled form
- [ ] Update works correctly
- [ ] Delete shows confirmation
- [ ] Search/filter works
- [ ] Animations play smoothly
- [ ] Mobile responsive (test on small screen)
- [ ] Navigation highlights correct item
- [ ] Sidebar toggle works

---

## Useful Resources

**File Patterns:**

- Look at `patients.js` for CRUD pattern
- Look at `dashboard.js` for data loading
- Look at `appointments.js` for filtering

**API Patterns:**

- CRUD pattern in `routes/api.js`
- Supabase queries: `select()`, `insert()`, `update()`, `delete()`
- Relationship loading: `.select('*, related_table(*)')`

**UI Patterns:**

- Modals: `UIUtils.showModal()`
- Tables: `TableUtils.createTable()`
- Messages: `UIUtils.showSuccess()`, `UIUtils.showError()`

---

Let's build! 🚀
