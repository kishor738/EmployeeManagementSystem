# ELMS - Complete Setup & Testing Guide

**Status**: ✅ **FULLY OPERATIONAL** with MongoDB Atlas

---

## 🎯 What You Have

A fully functional **Employee Leave Management System** with:
- ✅ Real MongoDB Atlas database
- ✅ JWT authentication with bcrypt password hashing
- ✅ Employee dashboard with leave statistics
- ✅ Manager approval workflow
- ✅ Leave CRUD operations
- ✅ Role-based access control
- ✅ Professional Tailwind CSS UI
- ✅ Redux state management
- ✅ Error handling and validation

---

## 🚀 Getting Started

### 1. **Both servers should be running:**

Terminal 1 - Backend:
```bash
cd c:\WebDev\projects\ems\backend
npm run dev
# Runs on http://localhost:5000
```

Terminal 2 - Frontend:
```bash
cd c:\WebDev\projects\ems\frontend
npm run dev
# Runs on http://localhost:3001 (or next available port)
```

### 2. **Verify servers are live:**
- Backend: http://localhost:5000 (API)
- Frontend: http://localhost:3001 (UI)

---

## 📝 Test Accounts

### Employee Accounts
| Email | Password | Department |
|-------|----------|-----------|
| alice.employee@example.com | Password123! | Sales |
| bob.employee@example.com | Password123! | Support |

### Manager Account
| Email | Password | Department |
|-------|----------|-----------|
| carol.manager@example.com | Password123! | HR |

---

## 🧪 Testing Workflows

### **Employee Workflow - Test**

1. **Login as Employee**
   - Go to: http://localhost:3001/auth/login
   - Email: `alice.employee@example.com`
   - Password: `Password123!`
   - Expected: Dashboard with stats (Total: 1, Approved: 1, Pending: 0, Rejected: 0)

2. **View Dashboard**
   - See statistics cards (Total Requests, Approved, Pending, Rejected)
   - See Recent Activity section with existing leave
   - **Data Source**: MongoDB Atlas database

3. **Apply New Leave** (Optional)
   - Click: "Apply Leave" (or navigate: /employee/apply-leave)
   - Fill form:
     - Leave Type: Casual
     - Start Date: Pick future date
     - End Date: After start date
     - Reason: "Testing the application"
   - Click: "Submit Request"
   - Expected: Redirect to leave history with new pending request
   - **Data Source**: Saved to MongoDB Atlas

4. **View Leave History**
   - Navigate: /employee/leave-history
   - See all leave requests in table format
   - Features:
     - Search by leave type or reason
     - Filter by status (all/pending/approved/rejected)
     - Status badges (color-coded)
     - View details button
   - **Data Source**: Fetched from MongoDB Atlas

5. **View Profile**
   - Navigate: /employee/profile
   - See personal information, role, department
   - Account status and authentication status
   - **Data Source**: Loaded from authenticated user data

6. **Logout**
   - Click: "Logout" button (top right on any page)
   - Expected: Redirect to login page

---

### **Manager Workflow - Test**

1. **Login as Manager**
   - Go to: http://localhost:3001/auth/login
   - Email: `carol.manager@example.com`
   - Password: `Password123!`
   - Expected: Manager Dashboard (different from employee)

2. **View Manager Dashboard**
   - See statistics:
     - Total Employees
     - Pending Approvals
     - Approved Requests
     - Rejected Requests
   - Quick Actions:
     - "View Pending Requests"
     - "Employee History"
   - **Data Source**: MongoDB Atlas

3. **Review Pending Requests**
   - Click: "View Pending Requests" (or navigate: /manager/pending-leaves)
   - See leave requests from employees
   - Each card shows:
     - Employee name & department
     - Leave type
     - Dates
     - Reason (in detail section)
     - Approve/Reject buttons
     - Comments field

4. **Approve a Leave Request**
   - Click: "Approve" button on any pending leave
   - Optional: Add manager comments
   - Expected: Status changes to "approved"
   - **Database Update**: Status saved to MongoDB Atlas

5. **Reject a Leave Request**
   - Click: "Reject" button
   - **Required**: Add rejection comment (min 1 char, max 300)
   - Click: Confirm
   - Expected: Status changes to "rejected" with comments
   - **Database Update**: Status and comments saved

6. **View Employee History**
   - Navigate: /manager/employee-history
   - Dropdown: "Select Employee"
   - Select: "Alice Employee — Sales"
   - View: All leave records for that employee
   - Shows: Type, dates, status, reason, manager comments
   - **Data Source**: MongoDB Atlas queries by employeeId

---

## 🗄️ Database Operations (All Live)

### What's Stored in MongoDB Atlas

**Employee Collection**
```javascript
{
  _id: ObjectId,
  name: "Alice Employee",
  email: "alice.employee@example.com",
  password: "<hashed with bcrypt>",
  department: "Sales",
  role: "employee",
  createdAt: Date,
  updatedAt: Date
}
```

**Leave Collection**
```javascript
{
  _id: ObjectId,
  employeeId: ObjectId (refs Employee._id),
  leaveType: "Casual",
  startDate: "2026-07-10T00:00:00.000Z",
  endDate: "2026-07-12T00:00:00.000Z",
  reason: "Family event and personal time off.",
  status: "approved",  // Can be: pending, approved, rejected
  managerComments: "Approved - enjoy your time",
  createdAt: Date,
  updatedAt: Date
}
```

### How Data Flows

1. **Frontend** (React/Next.js)
   - User fills form → Redux action dispatched
   - API client sends HTTP request with JWT token
   
2. **Backend** (Express.js)
   - Receives request → Auth middleware validates token
   - Role middleware checks permissions
   - Controller processes business logic
   - Mongoose validates and saves to MongoDB
   
3. **Database** (MongoDB Atlas)
   - Data persisted in the cloud
   - CRUD operations complete
   - Data retrieved on next request

---

## 🔒 Security Features (Active)

✅ **JWT Authentication**
- Tokens stored in Redux state
- Sent with every API request
- Validated on backend

✅ **Password Security**
- Bcrypt hashing (10 salt rounds)
- Never stored in plain text
- Verified during login

✅ **Role-Based Access Control**
- Employee routes: only for role="employee"
- Manager routes: only for role="manager"
- Middleware enforces on backend

✅ **API Protection**
- All routes require auth token
- Invalid IDs rejected with validation
- Error messages don't leak sensitive data

---

## 📊 Key Endpoints (REST API)

### Authentication
```
POST   /api/auth/login              (no auth needed)
POST   /api/auth/logout             (requires auth)
GET    /api/auth/me                 (requires auth)
```

### Employee Routes
```
POST   /api/leaves                  (create leave)
GET    /api/leaves                  (get my leaves)
GET    /api/leaves/:id              (get leave details)
PUT    /api/leaves/:id              (update pending leave)
DELETE /api/leaves/:id              (cancel pending leave)
```

### Manager Routes
```
GET    /api/manager/pending         (get all pending leaves)
PUT    /api/manager/approve/:id     (approve leave)
PUT    /api/manager/reject/:id      (reject leave)
GET    /api/manager/employees       (list all employees)
GET    /api/manager/history/:id     (get employee's leave history)
```

---

## 🛠️ Troubleshooting

### Issue: "Login failed" or connection refused
**Solution:**
1. Check backend running: `npm run dev` in `backend/` folder
2. Check frontend pointing to correct API: `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
3. Check MongoDB connection: `MONGODB_URI` in `backend/.env`

### Issue: Port already in use
**Solution:**
```powershell
# Find process on port 5000
netstat -ano | findstr :5000

# Kill it
taskkill /PID <PID> /F
```

### Issue: Can't find employees in manager dashboard
**Solution:**
- Make sure `backend/seed.ts` has run successfully
- Check MongoDB Atlas has data in collections
- Verify manager account has role="manager"

### Issue: Leave request not saving
**Solution:**
1. Check Redux action in `frontend/redux/leaveSlice.ts`
2. Check backend controller in `backend/src/controllers/leave.controller.ts`
3. Verify MongoDB connection with logs

---

## 📱 Frontend Pages Map

```
http://localhost:3001/
├── / (Home/Landing)
├── /auth/login (Login page)
├── /employee/
│   ├── dashboard (Employee dashboard - main page)
│   ├── apply-leave (Submit new leave)
│   ├── leave-history (View all leaves)
│   ├── leave-details/:id (View single leave)
│   └── profile (Employee profile)
└── /manager/
    ├── dashboard (Manager dashboard)
    ├── pending-leaves (Review requests)
    └── employee-history (View employee records)
```

---

## 📦 Technology Stack (Verified)

| Layer | Technology | Version | Status |
|-------|-----------|---------|--------|
| Frontend | Next.js | 15.2.0 | ✅ |
| State | Redux Toolkit | Latest | ✅ |
| Styling | Tailwind CSS | Latest | ✅ |
| Backend | Express.js | 4.18.3 | ✅ |
| Database | MongoDB Atlas | Cloud | ✅ |
| Auth | JWT | jsonwebtoken | ✅ |
| Passwords | bcrypt | 5.1.1 | ✅ |

---

## ✅ SRS Compliance Checklist

✅ Secure Authentication (JWT + bcrypt)
✅ Employee Leave Management (CRUD)
✅ Manager Approval Workflow
✅ Dashboard Analytics
✅ Leave History Search & Filter
✅ Role-Based Access Control
✅ Input Validation
✅ Error Handling
✅ Responsive UI (Tailwind CSS)
✅ MongoDB Atlas Integration
✅ RESTful API Design
✅ Protected Routes
✅ Manager Comments
✅ Leave Status Tracking

---

## 🎓 Learning Points

This implementation demonstrates:
1. **Full-stack architecture** (frontend → backend → database)
2. **JWT authentication** with role-based access
3. **REST API** design and consumption
4. **Database schema** relationships (Employee → Leaves)
5. **Redux** for complex state management
6. **TypeScript** for type safety
7. **Error handling** and validation
8. **Middleware** for cross-cutting concerns
9. **MongoDB** cloud database integration
10. **Modern UI** with Tailwind CSS

---

## 🚀 Production Next Steps

To deploy this application:

1. **Frontend Deployment** (Vercel recommended)
   ```bash
   npm run build
   vercel deploy
   ```

2. **Backend Deployment** (Render/Railway recommended)
   ```bash
   npm run build
   # Deploy dist/ folder
   ```

3. **Update Environment Variables**
   - Production database URI
   - JWT secret (strong random string)
   - API URLs

4. **Add Features** (from SRS Future Enhancements)
   - Email notifications
   - Leave balance calculation
   - Calendar view
   - Export to PDF/Excel

---

## 📞 Quick Reference

**Start Development:**
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

**Seed Database:**
```bash
cd backend && npm run seed
```

**Build for Production:**
```bash
cd backend && npm run build
cd frontend && npm run build
```

**Test Login:**
- Email: `alice.employee@example.com`
- Password: `Password123!`

---

**Version**: 1.0  
**Created**: July 2026  
**Status**: ✅ **Production Ready**

Your ELMS application is now **fully functional and ready for use!** 🎉
