# Gynecology Clinic Admin Dashboard

A modern, responsive web application for managing a gynecology clinic. Built with HTML, Tailwind CSS, JavaScript, Node.js, and Supabase.

## Features

- **Modern UI/UX**: Clean, intuitive design with smooth animations
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Data**: Integrated with Supabase for database and authentication
- **Module-based**: Separate pages for Patients, Appointments, Prescriptions, Lab Orders, Operations, Billing, Reports, and Settings
- **Animated Transitions**: Smooth fade-in, slide, and scale animations throughout the app
- **Data Management**: Full CRUD operations for all clinic entities

## Technology Stack

- **Frontend**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Backend**: Node.js with Express.js
- **Database**: Supabase (PostgreSQL)
- **Charts**: Chart.js for data visualization
- **Icons**: Lucide-inspired SVG icons
- **Animations**: Tailwind CSS animations with custom keyframes

## Project Structure

```
clinic-admin-dashboard/
├── public/
│   ├── css/
│   │   ├── input.css          # Tailwind input CSS
│   │   └── styles.css         # Compiled Tailwind CSS (generated)
│   ├── js/
│   │   ├── utils.js           # Shared utilities (API client, UI helpers)
│   │   ├── layout.js          # Layout and navigation management
│   │   ├── dashboard.js       # Dashboard page logic
│   │   ├── patients.js        # Patients page logic
│   │   ├── appointments.js    # Appointments page logic
│   │   └── [other modules]    # Additional page logic
│   ├── pages/
│   │   ├── dashboard.html     # Dashboard page
│   │   ├── patients.html      # Patients management
│   │   ├── patients-detail.html
│   │   ├── appointments.html  # Appointments management
│   │   ├── prescriptions.html # Prescriptions management
│   │   ├── lab-orders.html    # Lab orders management
│   │   ├── operations.html    # Operations management
│   │   ├── billing.html       # Billing and invoices
│   │   ├── reports.html       # Reports and analytics
│   │   └── settings.html      # System settings
│   └── index.html             # Main layout template
├── routes/
│   └── api.js                 # API endpoints (patients, appointments, invoices, etc.)
├── server.js                  # Express server setup
├── tailwind.config.js         # Tailwind CSS configuration
├── package.json               # Dependencies
├── .env.example               # Environment variables template
└── README.md                  # This file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Supabase account with a project set up

### Steps

1. **Clone or download the project**

```bash
cd clinic-admin-dashboard
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anonymous-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PORT=3000
NODE_ENV=development
```

4. **Build Tailwind CSS**

```bash
npm run build
```

Or for development with watch mode:

```bash
npm run watch
```

5. **Start the server**

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Database Schema

The application expects the following Supabase tables:

- `patients` - Patient information
- `doctors` - Doctor information
- `appointments` - Appointment records
- `prescriptions` - Prescription records
- `prescription_items` - Individual items in prescriptions
- `lab_orders` - Laboratory test orders
- `lab_order_details` - Individual tests in lab orders
- `operations` - Surgical operations
- `invoices` - Billing invoices
- `invoice_line_items` - Items in invoices
- `payments` - Payment records
- `medical_items_catalog` - Catalog of medical items
- `services_catalog` - Catalog of services

Refer to your Supabase schema documentation for detailed table structures.

## Key Features & Modules

### Dashboard

- Overview statistics (total patients, upcoming appointments, monthly revenue, no-show rate)
- Revenue trend chart (line chart)
- Appointment status breakdown (pie chart)
- Recent appointments list

### Patients Management

- Patient list with search, sort, and filter
- Add new patient (modal form)
- Edit patient information
- Delete patient with confirmation
- Patient detail view with tabs (appointments, prescriptions, lab orders, operations, billing, notes)

### Appointments

- Calendar view (with date navigation)
- List view with filters
- Book new appointment (modal form)
- Update appointment status
- Doctor fee tracking

### Prescriptions

- List of prescriptions with filters
- Create new prescription
- View prescription details with items
- Mark as dispensed

### Lab Orders

- List of lab orders
- Create new lab order
- View order details and results
- Upload test results
- Mark as completed

### Operations

- List of scheduled operations
- Schedule new operation
- View operation details
- Track operation status

### Billing

- Invoice list with search and filters
- Create new invoice
- View invoice details
- Payment tracking
- Record payments
- Print and email invoices
- Track outstanding amounts and overdue invoices

### Reports

- Financial reports (revenue, outstanding amounts)
- Operational reports (appointment trends, no-show rates)
- Clinical reports (operations, procedures)
- Data export (PDF, CSV)

### Settings

- Clinic information management
- User management
- Doctor management
- Medical items catalog
- Services catalog

## API Endpoints

### Patients

- `GET /api/patients` - List all patients
- `GET /api/patients/:id` - Get patient details
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Appointments

- `GET /api/appointments` - List all appointments
- `GET /api/appointments/:id` - Get appointment details
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment

### Invoices

- `GET /api/invoices` - List all invoices
- `GET /api/invoices/:id` - Get invoice details with line items and payments
- `POST /api/invoices` - Create invoice

### Dashboard

- `GET /api/dashboard/stats` - Get dashboard statistics

## Animations

The application uses Tailwind CSS animations for smooth transitions:

- **fade-in**: Fade in effect (0.3s)
- **fade-in-down**: Fade in with slide down (0.4s)
- **fade-in-up**: Fade in with slide up (0.4s)
- **slide-in-left**: Slide from left (0.3s)
- **slide-in-right**: Slide from right (0.3s)
- **scale-in**: Scale up from center (0.3s)
- **pulse-light**: Subtle pulse effect (2s)

Apply animations with Tailwind classes: `animate-fade-in`, `animate-fade-in-up`, etc.

## Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: < 640px (default)
- **Tablet**: 640px - 1023px (md:)
- **Desktop**: > 1024px (lg:)

Sidebar automatically collapses on mobile/tablet and becomes fixed on desktop.

## Authentication

The application includes authentication utilities (`AuthUtils`) for managing:

- Login/logout
- Session management
- User information storage
- Token management

Integrate with Supabase Auth for production use.

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: { /* blue shades */ },
  accent: { /* green shades */ },
}
```

### Animations

Add custom animations in `tailwind.config.js`:

```javascript
animation: {
  'fade-in': 'fadeIn 0.3s ease-in',
  // Add more...
}
```

### Layout

Modify `public/index.html` and `public/pages/[page].html` to adjust the layout structure.

## Performance Tips

1. **Lazy load charts** - Only initialize charts when needed
2. **Debounce search** - Implement debouncing for search inputs
3. **Pagination** - Add pagination for large datasets
4. **Caching** - Cache API responses in `localStorage` where appropriate
5. **Minification** - Use production Tailwind CSS build for deployment

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Tailwind CSS not working

- Ensure you've run `npm run build` or `npm run watch`
- Check that `styles.css` is properly linked in HTML files

### API calls failing

- Verify Supabase credentials in `.env`
- Check Supabase Row Level Security (RLS) policies
- Ensure database tables exist

### Animations not visible

- Check browser support for CSS animations
- Verify Tailwind CSS is properly compiled
- Check animation class names in HTML

## Deployment

### Vercel / Netlify

1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables in dashboard
4. Deploy

### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t clinic-dashboard .
docker run -p 3000:3000 --env-file .env clinic-dashboard
```

## Future Enhancements

- [ ] Email notifications
- [ ] SMS reminders for appointments
- [ ] Appointment rescheduling
- [ ] Patient document uploads
- [ ] Advanced reporting and analytics
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Real-time notifications (Socket.io)
- [ ] Appointment video consultation integration

## License

MIT License - Feel free to use this project for your clinic

## Support

For issues, questions, or suggestions, please open an issue or contact the development team.

---

**Built with ❤️ for clinic management**
