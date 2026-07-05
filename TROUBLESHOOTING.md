# 🔧 Troubleshooting & Common Issues Guide

## 🚨 Startup Issues

### Issue 1: "Cannot find module 'express'"

**Error Message:**
```
Error: Cannot find module 'express'
```

**Cause**: Dependencies are not installed

**Solution**:
```bash
# Navigate to backend folder
cd backend

# Install all dependencies
npm install

# Verify installation
npm list express
```

**Prevention**: Always run `npm install` after cloning or extracting the project

---

### Issue 2: "MongoDB connection failed"

**Error Message:**
```
MongoDB connection error: MongoServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017
```

**Cause**: MongoDB service is not running

**Solution**:

**Windows:**
1. Open Services (services.msc)
2. Look for "MongoDB Server"
3. Right-click and select "Start"
4. Or run in Command Prompt: `mongod`

**macOS:**
```bash
# Start MongoDB service
brew services start mongodb-community

# Or run directly
mongod
```

**Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod

# Check status
sudo systemctl status mongod
```

**Verification**:
```bash
# Test connection
mongo # or mongosh
> use test
> db.version()  # Should return version number
```

---

### Issue 3: "Port 5000 is already in use"

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Cause**: Another process is using port 5000

**Solution**:

**Option 1: Change PORT in .env**
```env
MONGODB_URI=mongodb://localhost:27017/student_management
PORT=5001  # Changed from 5000
NODE_ENV=development
```

**Option 2: Kill the process using port 5000**

**Windows:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

**Verification**:
```bash
# Check port is free
netstat -ano | findstr :5000  # Should return nothing
```

---

### Issue 4: React app shows blank page

**Error Message**: No error, but page is blank

**Cause**: Multiple possibilities
- Backend not running
- Incorrect API URL
- React build issues

**Solution**:

1. **Check Browser Console** (F12 → Console tab)
   - Look for error messages
   - Common: "Failed to fetch from http://localhost:5000"

2. **Verify Backend is Running**
   ```bash
   # Test backend API
   curl http://localhost:5000
   ```

3. **Check Frontend .env**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Restart Frontend**
   ```bash
   # Stop current server (Ctrl+C)
   # Clear cache and restart
   npm start
   ```

5. **Clear Browser Cache**
   - Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
   - Select "Cached images and files"
   - Click "Clear data"
   - Reload page (Ctrl+R or Cmd+R)

---

### Issue 5: CORS Error in Console

**Error Message:**
```
Access to XMLHttpRequest at 'http://localhost:5000/api/students' 
from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Cause**: CORS not properly configured or backend not responding

**Solution**:

1. **Verify Backend is Running**
   ```bash
   # Should return JSON
   curl -X GET http://localhost:5000/api/students
   ```

2. **Check CORS in server.js**
   ```javascript
   // Should have this line:
   app.use(cors());
   ```

3. **Test API Directly**
   - Go to http://localhost:5000/api/students in browser
   - Should see JSON response

4. **Restart Both Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm start
   
   # Terminal 2 - Frontend
   cd frontend && npm start
   ```

---

## 📝 Data Issues

### Issue 6: Students not appearing after adding

**Symptom**: Form submits but student doesn't appear in table

**Solution**:

1. **Check API Response**
   - Open Browser DevTools (F12)
   - Go to Network tab
   - Submit the form
   - Click the POST request to /api/students
   - Check Response tab for success and data

2. **Verify MongoDB Connection**
   ```bash
   # In MongoDB shell
   use student_management
   db.students.find()  # Should show added students
   ```

3. **Check Form Validation**
   - Name: Must not be empty, max 50 characters
   - Age: Must be number between 1-120
   - Email: Must be valid email format

4. **Check Browser Console**
   - Look for errors in Console tab
   - Look for failed network requests in Network tab

---

### Issue 7: "Email already exists" error

**Error Message**:
```
Email already exists or invalid format
```

**Cause**: 
- Email field has invalid format
- Email validation error in backend

**Solution**:

1. **Verify Email Format**
   - Correct: `student@example.com`
   - Incorrect: `student@` or `student.example.com`

2. **Check MongoDB for Duplicates**
   ```bash
   db.students.find({ email: "your@email.com" })
   ```

3. **Clear Invalid Records**
   ```bash
   # Remove all students and start fresh
   db.students.deleteMany({})
   ```

---

### Issue 8: Deleted student still appears

**Symptom**: After clicking delete, student is still visible

**Solution**:

1. **Hard Refresh Browser**
   - Ctrl+Shift+R (Windows/Linux)
   - Cmd+Shift+R (macOS)

2. **Verify Deletion in Database**
   ```bash
   db.students.count()  # Should decrease by 1
   ```

3. **Check Network Response**
   - F12 → Network tab
   - Click DELETE request
   - Status should be 200
   - Response should have success: true

---

## 🎨 Styling Issues

### Issue 9: CSS not loading / styling looks broken

**Symptom**: Buttons not styled, colors missing

**Solution**:

1. **Check CSS File**
   ```bash
   # Verify file exists
   ls frontend/src/App.css
   ```

2. **Verify CSS is Imported**
   - In App.jsx, check:
   ```javascript
   import './App.css';
   ```

3. **Clear Cache**
   - DevTools → Settings → Network conditions
   - Check "Disable cache (while DevTools is open)"
   - Hard refresh page

4. **Rebuild Frontend**
   ```bash
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

---

### Issue 10: Not responsive on mobile

**Symptom**: Layout breaks on small screens

**Solution**:

1. **Verify Viewport Meta Tag**
   - index.html should have:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1" />
   ```

2. **Test in Browser DevTools**
   - F12 → Click device icon
   - Select different devices
   - Check if layout adjusts

3. **Check Media Queries**
   - App.css should have:
   ```css
   @media (max-width: 768px) { ... }
   @media (max-width: 480px) { ... }
   ```

---

## 🔍 API Issues

### Issue 11: API endpoint returns 404

**Error Message**:
```
404 Not Found
```

**Cause**: Wrong endpoint URL or route not defined

**Solution**:

1. **Verify Endpoint URL**
   - Correct: `http://localhost:5000/api/students`
   - Incorrect: `http://localhost:5000/students` (missing /api)

2. **Check Route Definition**
   - In server.js:
   ```javascript
   app.use('/api/students', studentRoutes);
   ```

3. **Test with curl**
   ```bash
   # Should work
   curl http://localhost:5000/api/students
   
   # Should return 404
   curl http://localhost:5000/students
   ```

---

### Issue 12: API returns 500 Internal Server Error

**Error Message**:
```
500 Internal Server Error
```

**Cause**: Error in route handler or database operation

**Solution**:

1. **Check Backend Terminal**
   - Look for error stack trace
   - Should show which line caused error

2. **Check Network Response**
   - F12 → Network tab
   - Click request
   - Response tab shows error details

3. **Verify Database Connection**
   ```bash
   # In MongoDB shell
   db.adminCommand("ping")  # Should return OK
   ```

4. **Restart Backend**
   ```bash
   # Ctrl+C to stop
   # Then restart
   npm start
   ```

---

## 🚀 Performance Issues

### Issue 13: App loads slowly

**Symptom**: Takes more than 5 seconds to load

**Solution**:

1. **Check Network Tab (DevTools)**
   - F12 → Network tab
   - Reload page
   - Look for large files or slow requests

2. **Check MongoDB Response Time**
   ```bash
   # In MongoDB shell
   db.students.find().explain("executionStats")
   ```

3. **Optimize API Response**
   - Verify MongoDB indexes are created
   - Limit data fields if needed

4. **Clear Node Modules**
   ```bash
   # Sometimes files get corrupted
   cd backend && rm -rf node_modules && npm install
   cd frontend && rm -rf node_modules && npm install
   ```

---

### Issue 14: Memory leak on repeated operations

**Symptom**: App gets slower with each add/edit/delete

**Solution**:

1. **Check Component Cleanup**
   - useEffect should return cleanup function:
   ```javascript
   useEffect(() => {
     // Setup
     return () => {
       // Cleanup
     };
   }, []);
   ```

2. **Monitor Memory in DevTools**
   - F12 → Memory tab
   - Take heap snapshot before and after operations
   - Compare sizes

3. **Restart Frontend**
   ```bash
   # Often solves temporary memory issues
   npm start
   ```

---

## 📚 Configuration Issues

### Issue 15: Environment variables not loading

**Symptom**: API calls go to wrong URL or wrong database

**Solution**:

1. **Verify .env File Exists**
   ```bash
   # Backend
   cat backend/.env
   
   # Frontend
   cat frontend/.env
   ```

2. **Restart After .env Changes**
   - Backend: npm start
   - Frontend: npm start
   - Changes to .env require restart

3. **Check Variable Names**
   - Backend: `MONGODB_URI`, `PORT`, `NODE_ENV`
   - Frontend: `REACT_APP_API_URL` (must have REACT_APP_ prefix)

4. **Verify No Spaces**
   ```env
   # Correct
   PORT=5000
   
   # Incorrect
   PORT = 5000
   PORT=5000 
   ```

---

## 🛠️ Advanced Troubleshooting

### Debugging Mode

**Backend Debug**:
```bash
# Add debug logging
NODE_DEBUG=* npm start
```

**Frontend Debug**:
```bash
# Use React DevTools Extension
# Chrome: Install React Developer Tools extension
# Then F12 → Components tab
```

### MongoDB Operations

```bash
# Connect to MongoDB
mongosh  # or mongo (older version)

# Switch to database
use student_management

# See all students
db.students.find()

# Count students
db.students.count()

# Find by ID
db.students.findById(ObjectId("..."))

# Delete all
db.students.deleteMany({})

# Create index
db.students.createIndex({ email: 1 })
```

### Network Debugging

```bash
# Windows: Check all connections
netstat -ano

# macOS/Linux: Check specific port
lsof -i :5000

# Test connectivity
curl -v http://localhost:5000/api/students
```

---

## 📞 When to Ask for Help

Provide this information when seeking help:

1. **Error Message** (exact text)
2. **Browser Console** (F12 → Console tab)
3. **Backend Terminal** (what it shows)
4. **MongoDB Status** (is it running?)
5. **Steps to Reproduce** (what you did before error)
6. **Operating System** (Windows/Mac/Linux)
7. **Node.js Version** (`node --version`)
8. **npm Version** (`npm --version`)

---

## 🔄 Complete Reset (Nuclear Option)

If everything is broken, do complete reset:

```bash
# Stop all running servers (Ctrl+C in terminals)

# Backend reset
cd backend
rm -rf node_modules package-lock.json
npm install
npm start

# In new terminal - Frontend reset
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start

# Clear MongoDB
# In MongoDB shell:
use student_management
db.students.deleteMany({})
```

---

## ✅ Verification Checklist

After fixing issues, verify:

- [ ] Backend running without errors
- [ ] Frontend loading without errors
- [ ] Can add student successfully
- [ ] Student appears in table
- [ ] Can view student details
- [ ] Can edit student
- [ ] Can delete student
- [ ] Refresh doesn't lose data
- [ ] Mobile view is responsive
- [ ] No console errors

---

**Still stuck? Check the README.md and ARCHITECTURE.md for more detailed information!**
