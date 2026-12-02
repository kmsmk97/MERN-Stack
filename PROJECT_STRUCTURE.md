# 📂 Project Structure

This document provides a detailed overview of the project structure and explains the purpose of each file and directory.

## Directory Tree

```
MERN-Stack-/
│
├── client/                          # React Frontend Application
│   ├── public/                      # Static files
│   │   └── vite.svg                 # Vite logo
│   │
│   ├── src/                         # Source files
│   │   ├── components/              # React components
│   │   │   ├── UserForm.jsx         # Form component for add/edit users
│   │   │   ├── UserForm.css         # Styles for UserForm
│   │   │   ├── UserList.jsx         # Component to display user list
│   │   │   └── UserList.css         # Styles for UserList
│   │   │
│   │   ├── App.jsx                  # Main App component
│   │   ├── App.css                  # App-level styles
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Global styles
│   │
│   ├── Dockerfile                   # Docker configuration for frontend
│   ├── nginx.conf                   # Nginx configuration for production
│   ├── index.html                   # HTML template
│   ├── vite.config.js               # Vite configuration
│   └── package.json                 # Frontend dependencies
│
├── Controllers/                     # Backend request handlers
│   └── UserControllers.js           # User CRUD operations logic
│
├── Model/                           # Database models
│   └── UserModel.js                 # Mongoose User schema
│
├── Routes/                          # API routes
│   └── UserRoutes.js                # User-related API endpoints
│
├── node_modules/                    # Backend dependencies (git ignored)
│
├── app.js                           # Express server entry point
├── package.json                     # Backend dependencies
├── package-lock.json                # Dependency lock file
│
├── .env                             # Environment variables (git ignored)
├── .env.example                     # Example environment file
├── .gitignore                       # Git ignore rules
│
├── Dockerfile.backend               # Docker configuration for backend
├── docker-compose.yml               # Docker Compose configuration
│
├── README.md                        # Main project documentation
├── QUICKSTART.md                    # Quick start guide
├── API_DOCUMENTATION.md             # API endpoint documentation
├── DOCKER.md                        # Docker deployment guide
├── CONTRIBUTING.md                  # Contribution guidelines
├── PROJECT_STRUCTURE.md             # This file
└── LICENSE                          # MIT License
```

## 📝 File Descriptions

### Root Directory Files

#### `app.js`
Main Express server file that:
- Configures middleware (CORS, body parser)
- Sets up routes
- Connects to MongoDB
- Starts the server
- Handles errors

#### `package.json`
Backend dependencies and scripts:
```json
{
  "dependencies": {
    "express": "Web framework",
    "mongoose": "MongoDB ODM",
    "cors": "Cross-origin resource sharing",
    "dotenv": "Environment variable management"
  },
  "devDependencies": {
    "nodemon": "Auto-restart server on changes"
  }
}
```

#### `.env` / `.env.example`
Environment configuration:
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment mode (development/production)
- `MONGODB_URI`: MongoDB connection string

#### `.gitignore`
Specifies files Git should ignore:
- `node_modules/`
- `.env` (secrets)
- Build files
- OS files
- IDE configs

### Backend Structure

#### `Controllers/UserControllers.js`
Request handlers for user operations:
- `getAllUsers()` - GET all users
- `addUsers()` - POST create user
- `getById()` - GET user by ID
- `updateUser()` - PUT update user
- `deleteUser()` - DELETE user

Each function:
1. Receives request data
2. Validates input
3. Performs database operation
4. Returns JSON response

#### `Model/UserModel.js`
Mongoose schema defining user structure:
```javascript
{
  name: String,      // 2-50 chars, required
  email: String,     // Valid email, unique, required
  age: Number,       // 1-150, required
  address: String,   // 5-200 chars, required
  timestamps: true   // Auto createdAt/updatedAt
}
```

#### `Routes/UserRoutes.js`
API endpoint definitions:
- `GET /` → getAllUsers
- `POST /` → addUsers
- `GET /:id` → getById
- `PUT /:id` → updateUser
- `DELETE /:id` → deleteUser

### Frontend Structure

#### `client/src/main.jsx`
React entry point:
- Imports React and ReactDOM
- Renders root App component
- Sets up React.StrictMode

#### `client/src/App.jsx`
Main application component:
- Manages global state (users, errors, loading)
- Handles API calls via Axios
- Renders UserForm and UserList
- Implements CRUD operations

**State Management:**
```javascript
{
  users: [],           // All users
  editingUser: null,   // Currently editing user
  loading: false,      // Loading state
  error: null         // Error messages
}
```

#### `client/src/components/UserForm.jsx`
Form component for creating/updating users:
- Controlled form inputs
- Client-side validation
- Dynamic mode (Add/Edit)
- Error display
- Form reset functionality

**Features:**
- Real-time validation
- Error messages per field
- Disabled state during submission
- Cancel editing option

#### `client/src/components/UserList.jsx`
Displays list of users:
- Card-based layout
- Loading spinner
- Empty state message
- Edit/Delete actions
- User count badge

**Display Elements:**
- Avatar with initials
- User information
- Action buttons
- Responsive grid

#### `client/vite.config.js`
Vite build configuration:
- React plugin
- Dev server port (3000)
- API proxy to backend (5000)
- Build optimizations

#### Styling Files

**Global Styles (`index.css`):**
- CSS reset
- CSS variables (colors, shadows)
- Typography
- Scrollbar customization

**Component Styles:**
- `App.css` - Layout, header, footer
- `UserForm.css` - Form elements, validation
- `UserList.css` - Card layout, animations

**Design System:**
```css
:root {
  --primary-color: #4f46e5;
  --secondary-color: #10b981;
  --danger-color: #ef4444;
  --warning-color: #f59e0b;
  /* ... more variables */
}
```

### Docker Files

#### `Dockerfile.backend`
Multi-stage Docker build for backend:
1. Node.js Alpine base
2. Install dependencies
3. Copy source files
4. Expose port 5000
5. Run with Node.js

#### `client/Dockerfile`
Multi-stage Docker build for frontend:
1. **Build stage**: 
   - Install dependencies
   - Build Vite app
2. **Production stage**:
   - Nginx Alpine base
   - Copy built files
   - Serve on port 80

#### `docker-compose.yml`
Orchestrates all services:
- **MongoDB**: Database service
- **Backend**: API service
- **Frontend**: Web interface

**Networking:**
- All services on `mern-network`
- Backend connects to MongoDB via service name
- Frontend proxies API requests to backend

### Documentation Files

#### `README.md`
Main documentation:
- Project overview
- Features list
- Installation guide
- Usage instructions
- Tech stack details

#### `QUICKSTART.md`
Step-by-step setup guide:
- Prerequisites checklist
- Detailed installation
- MongoDB setup (local/Atlas)
- Running the application
- Troubleshooting

#### `API_DOCUMENTATION.md`
Complete API reference:
- All endpoints
- Request/response formats
- Error codes
- cURL examples
- Validation rules

#### `DOCKER.md`
Docker deployment guide:
- Docker commands
- Service details
- Environment variables
- Production tips
- Troubleshooting

#### `CONTRIBUTING.md`
Guidelines for contributors:
- How to report bugs
- Feature requests
- Pull request process
- Code style
- Commit conventions

## 🔄 Data Flow

### Create User Flow
```
User fills form
    ↓
UserForm.jsx validates
    ↓
App.jsx calls API (POST /api/users)
    ↓
UserRoutes.js routes to controller
    ↓
UserControllers.addUsers() validates
    ↓
UserModel saves to MongoDB
    ↓
Response sent back
    ↓
App.jsx updates state
    ↓
UserList.jsx displays new user
```

### Read Users Flow
```
App.jsx mounts
    ↓
useEffect calls fetchUsers()
    ↓
API call (GET /api/users)
    ↓
UserRoutes.js routes to controller
    ↓
UserControllers.getAllUsers() queries DB
    ↓
MongoDB returns users
    ↓
Response sent back
    ↓
App.jsx sets users state
    ↓
UserList.jsx renders users
```

## 🛠️ Key Technologies

### Frontend Stack
- **React 18**: UI library with hooks
- **Vite**: Fast build tool and dev server
- **Axios**: HTTP client for API calls
- **CSS3**: Modern styling with variables and flexbox/grid

### Backend Stack
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Mongoose**: MongoDB ODM
- **dotenv**: Environment configuration
- **CORS**: Cross-origin support

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Nginx**: Production web server
- **Nodemon**: Development auto-reload

## 📦 Dependencies Overview

### Production Dependencies (Backend)
```json
{
  "express": "^4.21.2",      // Web server
  "mongoose": "^8.9.6",      // MongoDB ODM
  "cors": "^2.8.5",          // CORS middleware
  "dotenv": "^16.4.1"        // Environment vars
}
```

### Production Dependencies (Frontend)
```json
{
  "react": "^18.3.1",        // UI library
  "react-dom": "^18.3.1",    // React DOM renderer
  "axios": "^1.6.5"          // HTTP client
}
```

### Development Dependencies
```json
{
  "nodemon": "^3.1.9",                      // Backend hot reload
  "@vitejs/plugin-react": "^4.2.1",        // Vite React plugin
  "vite": "^5.0.11"                        // Build tool
}
```

## 🎯 Code Organization Principles

1. **Separation of Concerns**
   - Routes handle routing
   - Controllers handle logic
   - Models handle data structure

2. **Component-Based Architecture**
   - Reusable React components
   - Single responsibility per component
   - Props for data flow

3. **Environment Configuration**
   - Secrets in .env
   - Different configs for dev/prod
   - Never commit sensitive data

4. **Error Handling**
   - Try-catch in async functions
   - Descriptive error messages
   - Proper HTTP status codes

5. **Validation**
   - Client-side for UX
   - Server-side for security
   - Schema validation with Mongoose

## 🚀 Build Process

### Development
```bash
# Backend: nodemon watches for changes
npm run dev

# Frontend: Vite HMR (Hot Module Replacement)
cd client && npm run dev
```

### Production
```bash
# Frontend: Build optimized bundle
cd client && npm run build
# Output: client/dist/

# Backend: Run with Node.js
npm start
```

### Docker Production
```bash
# Build all images
docker-compose build

# Run all services
docker-compose up -d
```

## 📚 Additional Resources

- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [Vite Docs](https://vitejs.dev/)
- [Docker Docs](https://docs.docker.com/)

---

For questions about the project structure, please open an issue on GitHub.
