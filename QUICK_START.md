# 🚀 Quick Start Guide

Get the Student Management System up and running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js v14+ installed (`node --version`)
- ✅ npm installed (`npm --version`)
- ✅ MongoDB running on your system

## 3-Step Quick Start

### Step 1: Start MongoDB

**Windows:**
```bash
# MongoDB starts automatically, or run:
mongod
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### Step 2: Start Backend Server (Terminal 1)

```bash
cd backend
npm install
npm start
```

Wait for: `Server running on http://localhost:5000`

### Step 3: Start Frontend App (Terminal 2)

```bash
cd frontend
npm install
npm start
```

The app opens automatically at `http://localhost:3000` 🎉

---

## ✅ Verification Checklist

- [ ] MongoDB is running (no connection errors in backend console)
- [ ] Backend server shows "Server running on port 5000"
- [ ] Frontend loads without errors in browser
- [ ] Table shows "No students found" message
- [ ] "Add New Student" button is clickable

## 🎯 First Test

1. Click **"+ Add New Student"**
2. Fill in:
   - Name: John Doe
   - Age: 20
   - Email: john@example.com
3. Click **"Add Student"**
4. You should see the student in the table!

## 🆘 Still Having Issues?

### MongoDB Connection Error
```bash
# Check if MongoDB is running
# Windows: Task Manager → Services → MongoDB
# macOS: brew services list
# Linux: sudo systemctl status mongod
```

### Port Already in Use
```bash
# Change PORT in backend/.env or kill the process
# Windows: netstat -ano | findstr :5000
# macOS/Linux: lsof -i :5000
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

For detailed help, see [README.md](./README.md)

---

**Now you're ready to manage students! 📚**
