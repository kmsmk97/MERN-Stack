# ✅ Setup Checklist

Use this checklist to ensure your MERN Stack application is properly set up and running.

## 📋 Pre-Installation

### System Requirements
- [ ] Node.js v14+ installed (`node --version`)
- [ ] npm v6+ installed (`npm --version`)
- [ ] MongoDB installed (local) OR MongoDB Atlas account (cloud)
- [ ] Git installed (optional, for cloning)
- [ ] Text editor/IDE installed (VS Code recommended)
- [ ] Terminal/Command Prompt access

### Optional
- [ ] Docker installed (for containerized deployment)
- [ ] Docker Compose installed
- [ ] Postman or similar API testing tool

---

## 📦 Installation Steps

### Backend Setup
- [ ] Navigated to project root directory
- [ ] Ran `npm install` successfully
- [ ] All dependencies installed without errors
- [ ] Created `.env` file from `.env.example`
- [ ] Updated `.env` with correct values:
  - [ ] PORT set (default: 5000)
  - [ ] NODE_ENV set (development or production)
  - [ ] MONGODB_URI configured correctly

### Frontend Setup
- [ ] Navigated to `client` directory
- [ ] Ran `npm install` successfully
- [ ] All dependencies installed without errors
- [ ] Verified `vite.config.js` proxy settings

### Database Setup
- [ ] MongoDB service is running
- [ ] Can connect to MongoDB:
  - [ ] Local: `mongosh` connects successfully
  - [ ] Atlas: Connection string tested
- [ ] Database user credentials are correct (if using Atlas)
- [ ] IP whitelist configured (if using Atlas)

---

## 🚀 Running the Application

### Backend Server
- [ ] Opened terminal in project root
- [ ] Ran `npm run dev`
- [ ] Server started without errors
- [ ] Saw "✓ Connected to MongoDB" message
- [ ] Saw "✓ Server is running on port 5000" message
- [ ] No error messages in console

### Frontend Application
- [ ] Opened second terminal
- [ ] Navigated to `client` directory
- [ ] Ran `npm run dev`
- [ ] Vite dev server started
- [ ] Saw URL: "http://localhost:3000"
- [ ] No error messages in console

### Browser Access
- [ ] Opened browser
- [ ] Navigated to `http://localhost:3000`
- [ ] Page loads without blank screen
- [ ] No console errors (press F12 to check)
- [ ] Can see the header "User Management System"
- [ ] Can see the form on the left
- [ ] Can see "Users List" section on the right

---

## 🧪 Testing Functionality

### Create User (POST)
- [ ] Filled out the form with test data:
  - Name: Test User
  - Email: test@example.com
  - Age: 25
  - Address: 123 Test Street
- [ ] Clicked "Add User" button
- [ ] User appeared in the list on the right
- [ ] No error messages shown
- [ ] Form cleared after submission

### Read Users (GET)
- [ ] Users list displays correctly
- [ ] Can see user cards with:
  - [ ] Avatar with initials
  - [ ] Name
  - [ ] Email
  - [ ] Age
  - [ ] Address
  - [ ] Edit and Delete buttons
- [ ] User count badge shows correct number

### Update User (PUT)
- [ ] Clicked "Edit" button on a user
- [ ] Form populated with user's data
- [ ] Modified some fields
- [ ] Clicked "Update User" button
- [ ] Changes reflected in the user list
- [ ] No error messages shown

### Delete User (DELETE)
- [ ] Clicked "Delete" button on a user
- [ ] Confirmation dialog appeared
- [ ] Clicked "OK" to confirm
- [ ] User removed from list
- [ ] User count updated

### Form Validation
- [ ] Tried submitting empty form
- [ ] Error messages appeared for all required fields
- [ ] Tried invalid email format
- [ ] Email error message appeared
- [ ] Tried age less than 1 or more than 150
- [ ] Age error message appeared
- [ ] All validation works as expected

---

## 🔍 API Testing (Optional)

### Health Check
```bash
curl http://localhost:5000/api/health
```
- [ ] Returns: `{"status":"OK","message":"Server is running"}`

### Get All Users
```bash
curl http://localhost:5000/api/users
```
- [ ] Returns JSON with users array
- [ ] Status code: 200

### Create User
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"API Test","email":"api@test.com","age":30,"address":"API Street"}'
```
- [ ] Returns created user with _id
- [ ] Status code: 201

### Get User by ID
```bash
curl http://localhost:5000/api/users/USER_ID
```
- [ ] Returns specific user
- [ ] Status code: 200

### Update User
```bash
curl -X PUT http://localhost:5000/api/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","email":"updated@test.com","age":31,"address":"Updated St"}'
```
- [ ] Returns updated user
- [ ] Status code: 200

### Delete User
```bash
curl -X DELETE http://localhost:5000/api/users/USER_ID
```
- [ ] Returns deleted user
- [ ] Status code: 200

---

## 🐳 Docker Setup (Optional)

### Docker Prerequisites
- [ ] Docker installed and running
- [ ] Docker Compose installed
- [ ] Docker daemon is running

### Docker Deployment
- [ ] Ran `docker-compose up --build`
- [ ] All three services started:
  - [ ] mern-mongodb
  - [ ] mern-backend
  - [ ] mern-frontend
- [ ] No error messages in logs
- [ ] Can access application at `http://localhost:3000`
- [ ] All features work as expected

### Docker Verification
```bash
docker-compose ps
```
- [ ] All services show "Up" status
- [ ] MongoDB on port 27017
- [ ] Backend on port 5000
- [ ] Frontend on port 3000

---

## 📱 Responsive Design Testing

### Desktop (1920x1080)
- [ ] Layout looks correct
- [ ] Two-column layout (form | user list)
- [ ] All elements visible
- [ ] No horizontal scroll

### Tablet (768x1024)
- [ ] Layout adapts properly
- [ ] Elements remain readable
- [ ] Touch targets are adequate

### Mobile (375x667)
- [ ] Single column layout
- [ ] Form is usable
- [ ] User cards stack vertically
- [ ] All buttons are accessible
- [ ] Text is readable

---

## 🔧 Troubleshooting Verification

If you checked any of these, refer to TROUBLESHOOTING.md:

### Backend Issues
- [ ] MongoDB won't connect
- [ ] Port 5000 in use
- [ ] Dependencies won't install
- [ ] Server crashes on start

### Frontend Issues
- [ ] Blank page
- [ ] API calls failing
- [ ] Port 3000 in use
- [ ] Build errors

### Database Issues
- [ ] Can't start MongoDB
- [ ] Connection string errors
- [ ] No users displaying
- [ ] Data not persisting

---

## ✅ Final Verification

### Code Quality
- [ ] No syntax errors in console
- [ ] No browser console errors
- [ ] API responses are properly formatted
- [ ] Error handling works correctly

### Security
- [ ] `.env` file is NOT committed to Git
- [ ] Sensitive data is in `.env`
- [ ] `.gitignore` includes `.env`

### Documentation
- [ ] Read README.md
- [ ] Reviewed API_DOCUMENTATION.md
- [ ] Know where to find help (TROUBLESHOOTING.md)

### Git Setup (if using version control)
- [ ] Initialized Git repository
- [ ] `.gitignore` is working
- [ ] Made initial commit
- [ ] Pushed to remote (if applicable)

---

## 🎉 Completion

### Application Status
- [ ] Backend server running smoothly
- [ ] Frontend application loading correctly
- [ ] Database connected and working
- [ ] All CRUD operations functioning
- [ ] Form validation working
- [ ] No critical errors

### Next Steps
Once everything is checked:
1. ✅ Start developing new features
2. ✅ Customize the design
3. ✅ Add authentication
4. ✅ Deploy to production
5. ✅ Share with others

---

## 📝 Notes Section

Use this space to note any issues or customizations:

```
Date: ________________

Issues Encountered:
_____________________________________
_____________________________________
_____________________________________

Solutions Applied:
_____________________________________
_____________________________________
_____________________________________

Custom Modifications:
_____________________________________
_____________________________________
_____________________________________
```

---

## 🆘 Need Help?

If you couldn't check all the boxes:

1. **Check documentation:**
   - QUICKSTART.md for setup help
   - TROUBLESHOOTING.md for specific issues
   - API_DOCUMENTATION.md for API questions

2. **Common resources:**
   - Project README.md
   - MongoDB documentation
   - Express.js guides
   - React documentation

3. **Get support:**
   - Open an issue on GitHub
   - Check Stack Overflow
   - Review existing issues

---

## ✨ Success!

If you've checked all boxes in the main sections, congratulations! Your MERN Stack application is fully set up and running. You're ready to:

- 🎨 Customize the design
- 🔧 Add new features
- 📚 Learn from the code
- 🚀 Deploy to production
- 💼 Add to your portfolio

**Happy coding!** 🎉

---

*Keep this checklist handy for future setups or deployments!*
