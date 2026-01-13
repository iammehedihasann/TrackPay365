# TrackPay365 – Community Fund Management System

TrackPay365 is a role-based community fund management web application designed to manage members, contributions, and financial records in a transparent and structured manner. The system supports authentication, authorization (RBAC), real-time updates, and protected routes to ensure data integrity and secure access.

This project is suitable for **community funds, mosque committees, student organizations, and small cooperatives**.


## Preview 

<img width="1280" height="627" alt="image" src="https://github.com/user-attachments/assets/f0a5e7f1-50e5-4f17-b9d0-92d37bdedc0c" />

#  analysis

<img width="1276" height="585" alt="image" src="https://github.com/user-attachments/assets/22de57cc-12a5-4dab-80ac-e935bdf57c37" />

#  weekly contribute
<img width="457" height="510" alt="image" src="https://github.com/user-attachments/assets/c3d76519-f924-4560-9b6c-77353a81ea63" />

## 🚀 Features

### 🔐 Authentication & Authorization
- User login and registration
- Role-Based Access Control (RBAC)
  - **Admin**
  - **Member**
- Protected routes using React Router
- Unauthorized access prevention

### 👥 Member Management
- Add, edit, and remove members
- Member list with real-time updates
- Role assignment (Admin / Member)

### 💰 Contribution Management
- Weekly/monthly contribution tracking
- Real-time contribution updates
- Member-wise contribution history

### 📒 Ledger System
- Centralized ledger view
- Tracks total fund balance
- Contribution-based calculations

### 📊 Dashboard
- Overview of members, total fund, and contributions
- Role-based dashboard rendering

### 🧭 Navigation & UI
- Responsive Navbar
- Role-aware menu items
- Clean and modular UI components

---

## 🛠️ Tech Stack

### Frontend
- **React.js**
- **React Router DOM**
- **Context API** (State Management)
- **JavaScript (ES6+)**
- **CSS / Tailwind CSS** (optional)

### State & Logic
- React Hooks (`useState`, `useContext`, `useEffect`)
- Custom Protected Routes
- Centralized Context Providers

---


## 📁 Project Structure

```plaintext
src/
│
├── auth/
│   ├── Login.jsx
│   ├── ProtectedRoute.jsx
│
├── components/
│   ├── Navbar.jsx
│   ├── common/
│   │   ├── Button.jsx
│   │   └── Input.jsx
│
├── context/
│   ├── AuthContext.jsx
│   └── FundContext.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Members.jsx
│   ├── Contributions.jsx
│   ├── Ledger.jsx
│   └── Register.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## 🔑 Role-Based Access Control (RBAC)

| Role   | Access Rights |
|--------|---------------|
| Admin  | Dashboard, Members, Contributions, Ledger |
| Member | Dashboard, Contributions (limited) |

RBAC is enforced using:
- `AuthContext`
- `ProtectedRoute`
- Conditional route rendering

---

## 🔒 Protected Route Example

```jsx
<ProtectedRoute allowedRoles={["admin"]}>
  <Members />
</ProtectedRoute>
```

# ⚙️ Installation & Setup
## 1️⃣ Clone the Repository
```
git clone https://github.com/iammehedihasann/TrackPay365.git
cd TrackPay365
```

## 2️⃣ Install Dependencies
```
npm install
```
## 3️⃣ Run the Project
```
npm run dev
```
### The app will run at:
```
 http://localhost:5173

```

## 🧪 Sample Admin Credentials (Demo)
```plaintext
Role: Admin
Email: admin@test.com
Password: 123456
```
## 🚀 Deployment

This project can be deployed on:
- **Vercel** (Recommended) - Best for React/Vite apps
- **Firebase Hosting** - Same ecosystem as Firebase services
- **Netlify** - Alternative to Vercel

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel:
```bash
npm i -g vercel
cd community-fund-app
vercel
```

## 🧩 Future Improvements

- **Backend integration (Node.js / Express)**

- Database support (MongoDB / Firebase)

- Contribution export (CSV / PDF)

- Notification system

- Audit logs

- Multi-community support

- Payment gateway integration

## 📌 Use Cases

- ### Mosque fund management

- ### Community savings group

- ### Student fund tracking

- ### NGO micro-fund operations

## 🤝 Contribution Guidelines

- ### Fork the repository

- ### Create a feature branch

- ### Commit changes with clear messages

## Open a Pull Request

## 👤 Author
```
Mehedi Hasan
Frontend Developer | React Enthusiast
GitHub: https://github.com/iammehedihasann
```
