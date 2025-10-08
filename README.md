# TrackPay360

TrackPay360 is a full-stack web application for managing electronics shop sales, customer installments, payments, products, and notifications. It helps shop owners track customer payments, overdue installments, product inventory, and generate business reports—all in one place.

---

## Features

- **Customer Management:** Add, view, and analyze customer profiles and payment history.
- **Installment Tracking:** Create installment plans, record payments, and monitor overdue or partial payments.
- **Product Inventory:** Manage products, stock levels, and categories.
- **Payments:** Record, view, and confirm payments from customers.
- **Reports & Analytics:** Visualize key business metrics, overdue installments, and recent activities.
- **Notifications:** Automated and manual alerts for overdue payments, new registrations, and received payments.
- **Settings:** Manage account preferences and notification settings.
- **Responsive UI:** Modern, mobile-friendly design using React and TailwindCSS.
- **Backend API:** Node.js/Express REST API with MongoDB for data storage.

---

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS
- **Backend:** Node.js, Express, MongoDB
- **Other:** Docker, ESLint

---

## Getting Started

### Prerequisites

- Node.js & npm
- Docker (optional, for containerized setup)
- MongoDB (local or cloud)

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/TrackPay360.git
cd TrackPay360
```

### 2. Backend Setup

```bash
cd backend
npm install
```

- Configure environment variables in `.env` (see `.env.example` if available).
- Start MongoDB locally or use Docker Compose:

```bash
docker-compose up
```

- Run backend server:

```bash
npm start
```

### 3. Frontend Setup

```bash
cd ../fontend
npm install
npm run dev
```

- Visit [http://localhost:5173](http://localhost:5173) in your browser.

---

## Folder Structure

```
TrackPay360/
  backend/      # Node.js/Express API
    src/
      models/   # Mongoose models
      controllers/ # Route controllers
      routes/   # API routes
      services/ # Business logic
      cron/     # Scheduled jobs
      seed/     # Seed data scripts
  fontend/      # React frontend (Vite)
    src/
      components/ # Reusable UI components
      pages/      # Application pages
      assets/     # Images and icons
```

---

## Usage

- **Dashboard:** View KPIs and business summary.
- **Customers:** Add/view customers, see their payment and installment status.
- **Installments:** Create plans, record payments, track overdue.
- **Products:** Manage inventory and product details.
- **Payments:** View and add payment records.
- **Reports:** Analyze business metrics and export data.
- **Notifications:** See alerts and reminders.
- **Settings:** Update account and notification preferences.

---

## Contributing

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Create a Pull Request

---

## License

This project is licensed under the MIT License.

---

## Contact

For questions, suggestions, or support, please open an issue or contact [your-email@example.com](mailto:mehediextreme@gmail.com).
