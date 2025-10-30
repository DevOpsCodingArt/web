# Quick Start Guide

## 5-Minute Setup

### 1. Installation

```bash
# Navigate to project
cd clinic-admin-dashboard

# Install dependencies
npm install

# Build Tailwind CSS
npm run build
```

### 2. Configure Supabase

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 3. Start Server

```bash
npm start
```

Visit: http://localhost:3000

---

## Project Structure Overview

```
public/
├── index.html           → Main layout
├── pages/              → All page modules
│   ├── dashboard.html
│   ├── patients.html
│   ├── appointments.html
│   └── ...
├── js/                 → JavaScript logic
│   ├── utils.js        → Shared utilities
│   ├── layout.js       → Navigation & layout
│   ├── dashboard.js    → Dashboard logic
│   └── ...
└── css/
    ├── input.css       → Tailwind source
    └── styles.css      → Compiled CSS

routes/
└── api.js              → Express API routes

server.js              → Express server setup
tailwind.config.js     → Tailwind configuration
```

---

## Key Files & What They Do

### `server.js`

- Express server setup
- Static file serving
- API route configuration
- 404/error handling

### `public/js/utils.js`

- `APIClient` - API request helper
- `UIUtils` - UI components (modals, toasts, tables)
- `FormUtils` - Form handling
- `TableUtils` - Table rendering
- `ChartUtils` - Chart initialization
- `AuthUtils` - Authentication

### `public/js/layout.js`

- Sidebar toggle
- Navigation highlighting
- Mobile responsiveness

### `routes/api.js`

- Supabase integration
- CRUD endpoints
- Dashboard stats

---

## Common Tasks

### Add a New Page

1. **Create HTML file** in `public/pages/`:

```html
<script src="/js/utils.js"></script>
<script src="/js/my-page.js"></script>
```

2. **Create JS file** in `public/js/my-page.js`:

```javascript
class MyPage {
  async init() {
    // Load data
    const data = await apiClient.getPatients();
    // Render
    this.render(data);
  }
}
document.addEventListener("DOMContentLoaded", () => {
  new MyPage();
});
```

3. **Add route** in `server.js`:

```javascript
app.get("/my-page", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "my-page.html"));
});
```

### Add a New API Endpoint

Edit `routes/api.js`:

```javascript
router.get("/my-endpoint", async (req, res) => {
  try {
    const { data, error } = await supabase.from("my_table").select("*");

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

### Show a Modal

```javascript
UIUtils.showModal("Title", "<p>Content</p>", [
  {
    id: "submit",
    label: "Submit",
    class: "btn-primary",
    handler: () => {
      /* action */
    },
  },
  {
    id: "cancel",
    label: "Cancel",
    class: "btn-secondary",
    handler: () => UIUtils.closeModal(),
  },
]);
```

### Display a Toast Message

```javascript
UIUtils.showSuccess("Success message");
UIUtils.showError("Error message");
```

### Create a Table

```javascript
const table = TableUtils.createTable(
  [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
  ],
  data
);
element.appendChild(table);
```

### Make an API Call

```javascript
try {
  const data = await apiClient.getPatients();
  console.log(data);
} catch (error) {
  UIUtils.showError(error.message);
}
```

---

## Styling with Tailwind CSS

### Utility Classes

```html
<!-- Colors -->
<div class="bg-primary-600 text-white">Primary</div>
<div class="bg-accent-500">Accent</div>

<!-- Spacing -->
<div class="p-6 m-4">Padding & Margin</div>

<!-- Animations -->
<div class="animate-fade-in">Fade in</div>
<div class="animate-slide-in-right">Slide in</div>

<!-- Responsive -->
<div class="text-sm md:text-base lg:text-lg">Responsive text</div>
```

### Custom Components (in CSS)

```html
<!-- Pre-built components -->
<div class="card">Card</div>
<button class="btn btn-primary">Button</button>
<input class="form-input" />
<span class="badge badge-success">Badge</span>
```

---

## Animations

The app includes smooth animations:

- **fade-in** - 0.3s opacity transition
- **fade-in-up** - Fade + slide up
- **scale-in** - Zoom from center
- **slide-in-left/right** - Slide transition

Apply with: `animate-fade-in`, `animate-slide-in-up`, etc.

---

## Responsive Breakpoints

- **Mobile**: Default (< 640px)
- **Tablet**: `md:` (640px - 1023px)
- **Desktop**: `lg:` (> 1024px)

Sidebar auto-hides on mobile, becomes fixed on desktop.

---

## Database & Supabase

### Available Tables

- `patients` - Patient records
- `doctors` - Doctor information
- `appointments` - Appointment data
- `invoices` - Billing invoices
- `prescriptions` - Prescription records
- `lab_orders` - Lab test orders
- `operations` - Surgery operations

### Querying Example

```javascript
// In API route
const { data, error } = await supabase
  .from("patients")
  .select("*, appointments(*)")
  .eq("patient_id", id)
  .single();
```

---

## Authentication

Session management utilities:

```javascript
// Set user
AuthUtils.setCurrentUser({ id: 1, name: "John" });
AuthUtils.setAuthToken("token");

// Get user
const user = AuthUtils.getCurrentUser();

// Check auth
if (AuthUtils.isAuthenticated()) {
  /* ... */
}

// Logout
AuthUtils.logout();
```

---

## Development Tips

### Watch CSS Changes

```bash
npm run watch
```

### Debug API Calls

- Open browser DevTools
- Network tab shows all requests
- Check server console for errors

### Test Locally

```bash
npm start
# Navigate to http://localhost:3000
```

### Environment Variables

All sensitive data goes in `.env`:

- Supabase credentials
- API keys
- Server port

Never commit `.env` file!

---

## Troubleshooting

### Tailwind CSS Not Working

```bash
npm run build
# Check styles.css is generated
```

### API Calls Failing

- Check Supabase credentials in `.env`
- Verify database tables exist
- Check RLS policies allow access

### Sidebar Not Toggling

- Check browser console for errors
- Verify JavaScript is loaded

### Animations Not Showing

- Ensure styles.css is linked
- Check browser supports CSS animations
- Verify animation classes are applied

---

## Next Steps

1. ✅ Project is ready!
2. 📋 Start with Dashboard (already implemented)
3. 👥 Implement Patients module (structure in place)
4. 📅 Build remaining modules (Appointments, etc.)
5. 🚀 Deploy (see DEPLOYMENT.md)

---

## Useful Resources

- [Tailwind CSS Docs](https://tailwindcss.com)
- [Supabase Documentation](https://supabase.com/docs)
- [Express.js Guide](https://expressjs.com)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Happy coding! 🎉**
