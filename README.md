# Employee Leave Management System (ELMS)

A full-stack, production-ready Employee Leave Management System built with modern web technologies.

**Status**: ✅ **FULLY OPERATIONAL WITH MONGODB ATLAS**

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB Atlas account (free tier works)

### Installation & Setup

1. **Clone and install dependencies**
```bash
cd c:\WebDev\projects\ems

# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

2. **Configure environment variables**

Create `backend/.env` with your MongoDB Atlas credentials:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/elms?retryWrites=true&w=majority
MONGO_DB_NAME=elms
JWT_SECRET=YourVeryStrongSecretKey123456789
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

3. **Seed the database** (creates sample users)
```bash
cd backend
npm run seed
```

Sample credentials created:
- **Employee**: alice.employee@example.com / Password123!
- **Employee**: bob.employee@example.com / Password123!
- **Manager**: carol.manager@example.com / Password123!

4. **Start the application**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
# Server will start on http://localhost:5000
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
# App will start on http://localhost:3002 (or next available port)
```

---

## 📋 Features Implemented

### ✅ Authentication
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with role-based access
- Session management

### ✅ Employee Features
- **Dashboard**: View statistics (total, approved, pending, rejected leaves)
- **Apply Leave**: Submit leave requests with type, dates, and reason
- **Leave History**: View all leave requests with filtering and search
- **Leave Details**: View detailed leave information with manager comments
- **Profile**: View personal information and account details
- **Edit Pending**: Modify pending leave requests
- **Cancel Leave**: Cancel pending requests

### ✅ Manager Features
- **Dashboard**: View pending approvals and statistics
- **Pending Requests**: Review and approve/reject leave requests
- **Add Comments**: Add manager comments during approval/rejection
- **Employee History**: Search and view individual employee leave records
- **Employee List**: View all employees in the system

### ✅ Database Features
- MongoDB Atlas integration (cloud-based)
- Mongoose ODM with schema validation
- Automatic data persistence
- Leave status tracking (pending, approved, rejected)

---

## 🏗️ Project Structure

```
elms/
├── frontend/                 # Next.js 15 frontend
│   ├── app/                 # Next.js app router pages
│   │   ├── (auth)/login     # Login page
│   │   ├── employee/        # Employee routes
│   │   ├── manager/         # Manager routes
│   │   └── page.tsx         # Home page
│   ├── components/          # React components
│   ├── redux/               # Redux state management
│   ├── services/            # API client
│   └── package.json
│
├── backend/                  # Express.js backend
│   ├── src/
│   │   ├── config/          # Database & JWT config
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Auth & error handling
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API endpoints
│   │   ├── app.ts           # Express app setup
│   │   └── server.ts        # Server entry point
│   ├── seed.ts              # Seed script
│   └── package.json
│
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/auth/me` | Get current user |

### Leave Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/leaves` | Create leave request |
| GET | `/api/leaves` | Get employee's leaves |
| GET | `/api/leaves/:id` | Get leave details |
| PUT | `/api/leaves/:id` | Update leave (pending only) |
| DELETE | `/api/leaves/:id` | Cancel leave (pending only) |

### Manager Operations
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/manager/pending` | Get all pending leaves |
| PUT | `/api/manager/approve/:id` | Approve a leave |
| PUT | `/api/manager/reject/:id` | Reject a leave (requires comment) |
| GET | `/api/manager/employees` | Get all employees |
| GET | `/api/manager/history/:id` | Get employee's leave history |

---

## 🎯 Testing the Application

### Employee Workflow
1. Login with: `alice.employee@example.com` / `Password123!`
2. Navigate to Dashboard → view statistics
3. Click "Apply Leave" → submit a new request
4. View in "Leave History" → see status as "pending"
5. Once approved by manager → status changes to "approved"

### Manager Workflow
1. Login with: `carol.manager@example.com` / `Password123!`
2. Navigate to Dashboard → see pending approvals
3. Click "Pending Requests" → review employee leaves
4. Approve or Reject → with optional comments
5. Click "Employee History" → search and view individual records

---

## 🛠️ Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15, TypeScript, Tailwind CSS |
| **State Management** | Redux Toolkit |
| **Backend** | Express.js, TypeScript |
| **Database** | MongoDB Atlas |
| **Authentication** | JWT (jsonwebtoken) |
| **Password Security** | bcrypt |
| **HTTP Client** | Axios |

---

## 📦 Dependencies

### Frontend
- next 15.2.0
- react 19.0.0
- @reduxjs/toolkit
- axios
- tailwindcss

### Backend
- express 4.18.3
- mongoose 7.6.0
- jsonwebtoken 9.0.2
- bcrypt 5.1.1
- cors 2.8.5

---

## 🔒 Security Features

✅ JWT token-based authentication
✅ Password hashing with bcrypt (10 salt rounds)
✅ Protected API endpoints with auth middleware
✅ Role-based access control (employee/manager)
✅ Input validation on forms and API
✅ Error messages without sensitive data
✅ CORS enabled for frontend-backend communication

---

## 📊 Database Schema

### Employee (User) Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  department: String,
  role: String ("employee" | "manager"),
  createdAt: Date,
  updatedAt: Date
}
```

### Leave Request Collection
```javascript
{
  _id: ObjectId,
  employeeId: ObjectId (ref: User),
  leaveType: String ("Casual" | "Sick" | "Paid" | "Emergency"),
  startDate: Date,
  endDate: Date,
  reason: String,
  status: String ("pending" | "approved" | "rejected"),
  managerComments: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚨 Common Issues & Solutions

### Issue: Backend won't connect to MongoDB
**Solution**: 
- Verify `MONGODB_URI` is correct in `backend/.env`
- Check MongoDB Atlas IP whitelist includes your IP
- Ensure database user credentials are correct

### Issue: Frontend shows login failed
**Solution**:
- Ensure backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `frontend/.env.local`
- Verify both servers are running

### Issue: Port already in use
**Solution**:
```bash
# Kill process on specific port (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use a different port in .env
PORT=5001
```

---

## 📝 Validation Rules

### Login Form
- Email: required, valid email format
- Password: required, minimum 6 characters

### Leave Request Form
- Leave Type: required, must be Casual/Sick/Paid/Emergency
- Start Date: required, must be today or later
- End Date: required, must be >= Start Date
- Reason: required, maximum 500 characters

### Rejection
- Manager Comment: required, maximum 300 characters

---

## 🎓 Learning Resources

- Next.js Docs: https://nextjs.org/docs
- Express.js Docs: https://expressjs.com/
- MongoDB Docs: https://docs.mongodb.com/
- JWT: https://jwt.io/
- Redux Toolkit: https://redux-toolkit.js.org/

---

## 🚀 Future Enhancements

- [ ] Email notifications for leave requests
- [ ] Leave balance calculation
- [ ] Multi-level approval workflow
- [ ] Calendar view for leave requests
- [ ] Export reports (PDF/Excel)
- [ ] Real-time notifications
- [ ] Attendance integration
- [ ] Dark mode
- [ ] Unit & integration tests
- [ ] API rate limiting
- [ ] Docker containerization
- [ ] CI/CD pipeline

---

## 📄 SRS Compliance

This implementation fully satisfies the SRS requirements:

✅ Secure JWT authentication
✅ Employee leave management (CRUD operations)
✅ Manager approval workflow
✅ Dashboard analytics
✅ RESTful API design
✅ Responsive UI with Tailwind CSS
✅ Clean architecture with separation of concerns
✅ MongoDB Atlas database integration
✅ Role-based access control
✅ Input validation and error handling

---

## 📞 Support

For issues or questions, please check:
1. Backend logs in terminal
2. Browser console for frontend errors
3. MongoDB Atlas connection status
4. API endpoint health: `http://localhost:5000/api/auth/me` (with JWT)

---

**Version**: 1.0  
**Last Updated**: July 2026  
**Status**: Production Ready ✅

---

## 📤 Push this project to GitHub

Follow these steps to push the full workspace (frontend + backend) to your GitHub repo.

1. Initialize git (if not already) and commit all changes:

```bash
cd c:\WebDev\projects\ems
# initialize only if .git does not exist
git init
git add .
git commit -m "chore: initial commit - ELMS fullstack project"
```

2. Add your GitHub remote and push (HTTPS example):

```bash
git remote add origin https://github.com/kishor738/EmployeeManagementSystem.git
git branch -M main
git push -u origin main
```

If you prefer SSH, use:

```bash
git remote add origin git@github.com:kishor738/EmployeeManagementSystem.git
git push -u origin main
```

Authentication notes:
- For HTTPS, GitHub now requires a Personal Access Token (PAT) instead of password. Create a PAT with `repo` scope and use it when prompted for a password.
- For SSH, set up an SSH key and add the public key to your GitHub account.

If the push fails due to authentication, run the commands above and then follow the prompt instructions or ask me and I will guide you through generating a PAT or SSH key on Windows.

---
