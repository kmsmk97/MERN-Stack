# 🚀 Quick Start Guide

This guide will help you get the MERN Stack User Management application up and running quickly.

## Prerequisites Check

Before starting, verify you have:

```bash
# Check Node.js (should be v14 or higher)
node --version

# Check npm
npm --version

# Check if MongoDB is installed (for local development)
mongod --version
```

## Step 1: Install Dependencies

### Backend Dependencies
```bash
# From the root directory
npm install
```

### Frontend Dependencies
```bash
# Navigate to client directory
cd client
npm install
cd ..
```

## Step 2: Set Up MongoDB

### Option A: Local MongoDB

1. **Install MongoDB** (if not already installed):
   - Windows: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Mac: `brew install mongodb-community`
   - Linux: Follow [official guide](https://docs.mongodb.com/manual/administration/install-on-linux/)

2. **Start MongoDB:**
   ```bash
   # Windows (run as administrator)
   net start MongoDB
   
   # Mac/Linux
   brew services start mongodb-community
   # or
   sudo systemctl start mongod
   ```

3. **Verify MongoDB is running:**
   ```bash
   # Connect to MongoDB shell
   mongosh
   # or for older versions
   mongo
   ```

### Option B: MongoDB Atlas (Cloud - Recommended for Beginners)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new cluster (free tier available)
4. Create a database user:
   - Go to Database Access
   - Add New Database User
   - Set username and password (save these!)
5. Whitelist your IP:
   - Go to Network Access
   - Add IP Address
   - Choose "Allow Access from Anywhere" (for development only)
6. Get your connection string:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

## Step 3: Configure Environment Variables

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file:**

   For **Local MongoDB**:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/mern-users
   ```

   For **MongoDB Atlas**:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-users
   ```
   Replace `username` and `password` with your Atlas credentials.

## Step 4: Start the Application

### Method 1: Run Separately (Two Terminals)

**Terminal 1 - Backend Server:**
```bash
npm run dev
```
You should see:
```
✓ Connected to MongoDB
✓ Server is running on port 5000
✓ Environment: development
```

**Terminal 2 - Frontend App:**
```bash
cd client
npm run dev
```
You should see:
```
  VITE v5.0.11  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Method 2: Concurrent (Single Terminal)

Install concurrently:
```bash
npm install -D concurrently
```

Add to root `package.json` scripts:
```json
"scripts": {
  "start": "node app.js",
  "dev": "nodemon app.js",
  "client": "cd client && npm run dev",
  "dev:all": "concurrently \"npm run dev\" \"npm run client\""
}
```

Run both:
```bash
npm run dev:all
```

## Step 5: Access the Application

1. Open your browser
2. Go to: `http://localhost:3000`
3. You should see the User Management interface!

## Step 6: Test the Application

### Add a User
1. Fill out the form on the left:
   - Name: John Doe
   - Email: john@example.com
   - Age: 30
   - Address: 123 Main St, New York
2. Click "Add User"
3. User should appear on the right side

### Edit a User
1. Click the "Edit" button on any user card
2. Modify the information
3. Click "Update User"

### Delete a User
1. Click the "Delete" button on any user card
2. Confirm the deletion

## Troubleshooting

### Backend won't start

**Problem:** `MongoDB connection error`
- **Solution 1:** Make sure MongoDB is running
  ```bash
  # Check if MongoDB is running
  # Windows
  tasklist | findstr mongo
  
  # Mac/Linux
  ps aux | grep mongo
  ```
- **Solution 2:** Check your MongoDB URI in `.env`
- **Solution 3:** For Atlas, verify your IP is whitelisted

**Problem:** `Port 5000 already in use`
- **Solution:** Change the PORT in `.env` to something else (e.g., 5001)

### Frontend won't start

**Problem:** `Port 3000 already in use`
- **Solution:** Edit `client/vite.config.js` and change the port:
  ```javascript
  server: {
    port: 3001, // Change to any available port
    ...
  }
  ```

**Problem:** Dependencies not installed
- **Solution:** 
  ```bash
  cd client
  rm -rf node_modules package-lock.json
  npm install
  ```

### Cannot connect to backend from frontend

**Problem:** API calls failing
- **Solution:** Verify backend is running on port 5000
- **Solution:** Check the proxy configuration in `client/vite.config.js`

### CORS errors

**Problem:** CORS policy blocking requests
- **Solution:** Backend already has CORS enabled. If still having issues, restart both servers.

## Verify Everything Works

Test the API directly:

```bash
# Health check
curl http://localhost:5000/api/health

# Get all users
curl http://localhost:5000/api/users

# Create a user
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","age":25,"address":"123 Test St"}'
```

## Next Steps

- Read the [API Documentation](./API_DOCUMENTATION.md)
- Check out the [Contributing Guide](./CONTRIBUTING.md)
- Start building your own features!

## Need Help?

- Check the main [README.md](./README.md)
- Open an issue on GitHub
- Review MongoDB logs: Check the MongoDB log files for connection issues

## Common MongoDB Commands

```bash
# Show all databases
show dbs

# Use the application database
use mern-users

# Show collections
show collections

# View all users
db.users.find()

# Delete all users (be careful!)
db.users.deleteMany({})
```

Happy coding! 🎉
