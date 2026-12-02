# 🔧 Troubleshooting Guide

This guide helps you solve common issues when running the MERN Stack User Management application.

## Table of Contents
- [Backend Issues](#backend-issues)
- [Frontend Issues](#frontend-issues)
- [Database Issues](#database-issues)
- [Docker Issues](#docker-issues)
- [General Issues](#general-issues)

---

## Backend Issues

### ❌ Error: `Cannot find module 'express'`

**Cause:** Dependencies not installed

**Solution:**
```bash
npm install
```

---

### ❌ Error: `MongoDB connection error`

**Cause:** MongoDB not running or wrong connection string

**Solutions:**

1. **Check if MongoDB is running:**
   ```bash
   # Windows
   net start MongoDB
   
   # Mac
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

2. **Verify connection string in `.env`:**
   ```env
   # Local MongoDB
   MONGODB_URI=mongodb://localhost:27017/mern-users
   
   # MongoDB Atlas
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-users
   ```

3. **Test MongoDB connection:**
   ```bash
   mongosh
   # or
   mongo
   ```

---

### ❌ Error: `Port 5000 already in use`

**Cause:** Another application using port 5000

**Solutions:**

1. **Find what's using the port:**
   ```bash
   # Windows
   netstat -ano | findstr :5000
   
   # Mac/Linux
   lsof -i :5000
   ```

2. **Kill the process:**
   ```bash
   # Windows (replace PID with actual process ID)
   taskkill /PID <PID> /F
   
   # Mac/Linux
   kill -9 <PID>
   ```

3. **Or change the port in `.env`:**
   ```env
   PORT=5001
   ```

---

### ❌ Error: `ValidationError: User validation failed`

**Cause:** Invalid data sent to API

**Solution:** Check the data format:
```json
{
  "name": "John Doe",           // Required, 2-50 chars
  "email": "john@example.com",  // Required, valid email
  "age": 30,                    // Required, 1-150
  "address": "123 Main St"      // Required, 5-200 chars
}
```

---

### ❌ Error: `E11000 duplicate key error`

**Cause:** Email already exists in database

**Solutions:**

1. **Use a different email**

2. **Delete existing user:**
   ```bash
   mongosh
   use mern-users
   db.users.deleteOne({ email: "john@example.com" })
   ```

3. **Clear all users:**
   ```bash
   mongosh
   use mern-users
   db.users.deleteMany({})
   ```

---

### ❌ Backend starts but API doesn't respond

**Solutions:**

1. **Check if server is actually running:**
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **Check server logs for errors**

3. **Verify CORS is enabled** (already configured in app.js)

4. **Check firewall settings**

---

## Frontend Issues

### ❌ Error: `Cannot GET /`

**Cause:** Frontend dev server not running

**Solution:**
```bash
cd client
npm run dev
```

---

### ❌ Error: `Failed to fetch` or API calls failing

**Cause:** Backend not running or proxy misconfigured

**Solutions:**

1. **Ensure backend is running:**
   ```bash
   # In root directory
   npm run dev
   ```

2. **Check proxy configuration in `client/vite.config.js`:**
   ```javascript
   server: {
     port: 3000,
     proxy: {
       '/api': {
         target: 'http://localhost:5000',
         changeOrigin: true,
       }
     }
   }
   ```

3. **Verify backend URL:**
   ```bash
   curl http://localhost:5000/api/users
   ```

---

### ❌ Error: `Port 3000 already in use`

**Cause:** Another app using port 3000

**Solutions:**

1. **Change port in `client/vite.config.js`:**
   ```javascript
   server: {
     port: 3001,
     // ...
   }
   ```

2. **Or kill the process using port 3000:**
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -i :3000
   kill -9 <PID>
   ```

---

### ❌ Blank page or white screen

**Causes & Solutions:**

1. **Check browser console for errors** (F12)

2. **Clear cache and hard reload:**
   - Chrome/Edge: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Firefox: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)

3. **Rebuild the frontend:**
   ```bash
   cd client
   rm -rf node_modules package-lock.json dist
   npm install
   npm run dev
   ```

4. **Check if `index.html` exists in `client/`**

---

### ❌ Form validation not working

**Solutions:**

1. **Check browser console for JavaScript errors**

2. **Verify `UserForm.jsx` is properly imported in `App.jsx`**

3. **Clear browser cache**

---

### ❌ CSS styles not loading

**Solutions:**

1. **Check if CSS files are imported:**
   ```javascript
   // In component files
   import './ComponentName.css'
   ```

2. **Clear Vite cache:**
   ```bash
   cd client
   rm -rf node_modules/.vite
   npm run dev
   ```

---

## Database Issues

### ❌ MongoDB not starting

**Solutions:**

1. **Windows:**
   ```bash
   # Start as administrator
   net start MongoDB
   
   # If service doesn't exist
   "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --config "C:\Program Files\MongoDB\Server\7.0\bin\mongod.cfg"
   ```

2. **Mac:**
   ```bash
   # Using Homebrew
   brew services start mongodb-community
   
   # Manual start
   mongod --config /usr/local/etc/mongod.conf
   ```

3. **Linux:**
   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod  # Auto-start on boot
   ```

---

### ❌ Cannot connect to MongoDB Atlas

**Solutions:**

1. **Check IP whitelist:**
   - Go to Network Access in Atlas
   - Add your current IP or use 0.0.0.0/0 (development only)

2. **Verify credentials:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
   ```
   - Replace `username` and `password` with actual values
   - Don't use special characters in password (or URL-encode them)

3. **Check connection string format:**
   - Should NOT have `< >` brackets
   - Should include database name after `.net/`

4. **Test connection:**
   ```bash
   mongosh "mongodb+srv://username:password@cluster.mongodb.net/dbname"
   ```

---

### ❌ Database is empty / No users showing

**Solutions:**

1. **Check if you're connected to the right database:**
   ```bash
   mongosh
   show dbs
   use mern-users
   show collections
   db.users.find()
   ```

2. **Verify collection name in model** (`Model/UserModel.js`):
   ```javascript
   module.exports = mongoose.model("User", userSchema);
   // This creates a "users" collection (lowercase, pluralized)
   ```

3. **Add a test user manually:**
   ```bash
   mongosh
   use mern-users
   db.users.insertOne({
     name: "Test User",
     email: "test@example.com",
     age: 25,
     address: "123 Test St"
   })
   ```

---

## Docker Issues

### ❌ Error: `docker: command not found`

**Solution:** Install Docker Desktop from [docker.com](https://www.docker.com/get-started)

---

### ❌ Error: `Cannot connect to Docker daemon`

**Solutions:**

1. **Start Docker Desktop**

2. **Windows - Run as Administrator:**
   ```bash
   net start com.docker.service
   ```

3. **Linux - Start Docker service:**
   ```bash
   sudo systemctl start docker
   ```

---

### ❌ Docker containers not starting

**Solutions:**

1. **Check logs:**
   ```bash
   docker-compose logs
   docker-compose logs backend
   docker-compose logs mongodb
   ```

2. **Check if ports are available:**
   ```bash
   docker-compose down
   docker-compose up
   ```

3. **Rebuild containers:**
   ```bash
   docker-compose down
   docker-compose build
   docker-compose up
   ```

---

### ❌ MongoDB container exits immediately

**Solutions:**

1. **Check MongoDB logs:**
   ```bash
   docker-compose logs mongodb
   ```

2. **Remove volume and restart:**
   ```bash
   docker-compose down -v
   docker-compose up
   ```

---

## General Issues

### ❌ `npm install` fails

**Solutions:**

1. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

2. **Delete lock file and node_modules:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Update npm:**
   ```bash
   npm install -g npm@latest
   ```

4. **Check Node.js version:**
   ```bash
   node --version  # Should be v14 or higher
   ```

---

### ❌ Permission denied errors

**Solutions:**

**Windows:**
- Run PowerShell/CMD as Administrator

**Mac/Linux:**
```bash
# Fix npm permissions
sudo chown -R $USER:$(id -gn $USER) ~/.config
sudo chown -R $USER:$(id -gn $USER) ~/.npm
```

---

### ❌ CORS errors

**Cause:** Backend CORS not properly configured

**Solution:** Already configured in `app.js`, but verify:
```javascript
const cors = require("cors");
app.use(cors());
```

For specific origin:
```javascript
app.use(cors({
  origin: 'http://localhost:3000'
}));
```

---

### ❌ Nodemon not working

**Solutions:**

1. **Install globally:**
   ```bash
   npm install -g nodemon
   ```

2. **Use npx:**
   ```bash
   npx nodemon app.js
   ```

3. **Install locally:**
   ```bash
   npm install --save-dev nodemon
   ```

---

### ❌ Environment variables not loading

**Solutions:**

1. **Check `.env` file exists in root directory**

2. **Verify `.env` format:**
   ```env
   # Correct
   PORT=5000
   
   # Wrong (no spaces around =)
   PORT = 5000
   ```

3. **Check if `dotenv` is loaded in `app.js`:**
   ```javascript
   require('dotenv').config();
   ```

4. **Restart the server after changing `.env`**

---

## 🆘 Still Having Issues?

### Check System Requirements

```bash
# Node.js version
node --version  # Should be v14+

# npm version
npm --version   # Should be v6+

# MongoDB version
mongod --version  # Should be v4+
```

### Enable Debug Mode

Add to `.env`:
```env
NODE_ENV=development
DEBUG=express:*
```

### Get Help

1. **Check existing issues on GitHub**
2. **Search Stack Overflow**
3. **Review MongoDB logs:**
   ```bash
   # Windows
   C:\Program Files\MongoDB\Server\7.0\log\mongod.log
   
   # Mac
   /usr/local/var/log/mongodb/mongo.log
   
   # Linux
   /var/log/mongodb/mongod.log
   ```

4. **Open a new issue with:**
   - Operating system
   - Node.js version
   - Error messages
   - Steps to reproduce
   - Relevant logs

---

## 📝 Common Command Reference

```bash
# Start backend
npm run dev

# Start frontend
cd client && npm run dev

# Install dependencies
npm install
cd client && npm install

# Check running processes
# Windows
netstat -ano | findstr :5000
# Mac/Linux
lsof -i :5000

# MongoDB commands
mongosh
show dbs
use mern-users
db.users.find()
db.users.deleteMany({})

# Docker commands
docker-compose up
docker-compose down
docker-compose logs
docker-compose ps

# Git commands
git status
git add .
git commit -m "message"
git push
```

---

## ✅ Verification Checklist

Before seeking help, verify:

- [ ] Node.js and npm are installed
- [ ] MongoDB is running
- [ ] Dependencies are installed (`npm install` in root and client/)
- [ ] `.env` file exists with correct values
- [ ] Port 5000 is available for backend
- [ ] Port 3000 is available for frontend
- [ ] No firewall blocking connections
- [ ] Browser console shows no JavaScript errors
- [ ] API endpoints respond (test with curl or Postman)

---

**Happy debugging! 🐛** If you fixed an issue not listed here, consider contributing to this guide!
