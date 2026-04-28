# FinTrack — Personal Finance Tracker

A full-stack personal finance tracker with **JWT role-based access control**, secure income/expense logging, spending visualization, and admin dashboards.

## 🎯 Features

### User Features
- ✅ **Secure authentication** with JWT tokens
- ✅ **Log income & expenses** with categories, dates, and notes
- ✅ **Dashboard** showing balance, income, and expense summaries
- ✅ **Spending visualization** by category
- ✅ **Transaction management** (view, edit, delete)
- ✅ **Monthly reports** with savings percentage
- ✅ **Responsive UI** with modern dashboard design

### Admin Features
- ✅ **User management** dashboard
- ✅ **System metrics** (total users, transactions, revenue)
- ✅ **Analytics** including category trends and transaction volume
- ✅ **Access logs** for security monitoring
- ✅ **Role-based routing** with JWT verification

### Design Inspiration
Inspired by **Zerodha Console**, **Razorpay Dashboard**, and **Google Analytics** for a professional financial dashboard feel.

---

## 📂 Project Structure

```
finance tracker/
├── backend/
│   ├── routes/
│   │   ├── auth.js          # Login/signup endpoints
│   │   ├── transactions.js  # Transaction CRUD
│   │   └── admin.js         # Admin metrics & logs
│   ├── middleware/
│   │   └── auth.js          # JWT verification & role checks
│   ├── data/
│   │   └── db.js            # In-memory database (users, transactions, logs)
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx              # Auth page
│   │   │   ├── Signup.jsx             # Registration
│   │   │   ├── UserDashboard.jsx      # User overview
│   │   │   ├── Transactions.jsx       # Transaction list
│   │   │   ├── AddTransaction.jsx     # Add/edit form
│   │   │   ├── Reports.jsx            # Spending reports
│   │   │   ├── AdminDashboard.jsx     # Admin overview
│   │   │   ├── Users.jsx              # User management
│   │   │   └── Analytics.jsx          # System analytics
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx     # User route guard
│   │   │   ├── AdminRoute.jsx         # Admin route guard
│   │   │   ├── Sidebar.jsx            # Navigation
│   │   │   ├── Navbar.jsx             # Header
│   │   │   ├── SummaryCard.jsx        # KPI cards
│   │   │   ├── ChartCard.jsx          # Chart wrapper
│   │   │   └── TransactionTable.jsx   # Data table
│   │   ├── services/
│   │   │   └── api.js                 # API client with JWT
│   │   ├── context/
│   │   │   └── AuthContext.jsx        # Global auth state
│   │   ├── App.jsx                    # Router setup
│   │   ├── main.jsx                   # React entry
│   │   └── styles.css                 # Theme & layout
│   ├── vite.config.js
│   ├── index.html
│   └── package.json
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### 1. Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on **http://localhost:5000**

#### Sample Credentials
- **Admin**: `admin@fintrack.com` / `Admin@123`
- **User**: `rasheda@example.com` / `Password123`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:3000**

---

## 🔐 Authentication Flow

1. **Signup**: Create account → Get JWT token → Redirect to dashboard
2. **Login**: Verify credentials → Issue JWT → Attach token to API calls
3. **Protected Routes**: `ProtectedRoute` component checks JWT before rendering
4. **Admin Routes**: `AdminRoute` component verifies `role === 'admin'`

### JWT Structure
```json
{
  "id": "user-uuid",
  "role": "user|admin",
  "iat": 1234567890,
  "exp": 1234604290
}
```

---

## 🎨 Design System

| Element | Color | Usage |
|---------|-------|-------|
| Background | `#F8FAFC` | Page background |
| Cards | `#FFFFFF` | Containers |
| Primary | `#047857` | Buttons, accent |
| Income | `#047857` | Positive transactions |
| Expense | `#DC2626` | Negative transactions |
| Text | `#0F172A` | Primary text |
| Border | `#E2E8F0` | Card borders |

### Typography
- Sans-serif: `Inter, system-ui`
- Font weights: 400 (regular), 600 (semi-bold), 700 (bold)

---

## 📊 API Endpoints

### Auth
- `POST /api/auth/login` — User login
- `POST /api/auth/signup` — User registration

### Transactions (User)
- `GET /api/transactions` — List user transactions
- `POST /api/transactions` — Create transaction
- `PUT /api/transactions/:id` — Update transaction
- `DELETE /api/transactions/:id` — Delete transaction

### Admin (Protected)
- `GET /api/admin/users` — List all users
- `GET /api/admin/metrics` — Dashboard metrics
- `GET /api/admin/logs` — System access logs

All protected endpoints require `Authorization: Bearer <token>`

---

## 📝 Next Steps

To enhance the app:
1. **Database**: Replace in-memory storage with MongoDB/PostgreSQL
2. **Charts**: Integrate Chart.js or Recharts for visualizations
3. **Export**: Add CSV/PDF export functionality
4. **Email**: Send transaction reports via email
5. **2FA**: Two-factor authentication
6. **Mobile**: React Native version

---

## 📝 License

Personal project for learning full-stack development.
