# 🐳 Docker Deployment Guide

This guide explains how to run the MERN Stack application using Docker and Docker Compose.

## Prerequisites

- [Docker](https://www.docker.com/get-started) installed on your machine
- [Docker Compose](https://docs.docker.com/compose/install/) (usually comes with Docker Desktop)

## Quick Start

### 1. Clone and Navigate
```bash
git clone <repository-url>
cd MERN-Stack-
```

### 2. Start All Services
```bash
docker-compose up -d
```

This will start three services:
- **MongoDB** on port 27017
- **Backend API** on port 5000
- **Frontend** on port 3000

### 3. Access the Application
Open your browser and go to: `http://localhost:3000`

## Docker Commands

### Start Services
```bash
# Start in foreground (see logs)
docker-compose up

# Start in background
docker-compose up -d

# Start specific service
docker-compose up backend
```

### Stop Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (deletes data)
docker-compose down -v
```

### View Logs
```bash
# All services
docker-compose logs

# Follow logs (real-time)
docker-compose logs -f

# Specific service
docker-compose logs backend
docker-compose logs frontend
docker-compose logs mongodb
```

### Rebuild Services
```bash
# Rebuild all
docker-compose build

# Rebuild specific service
docker-compose build backend

# Rebuild and start
docker-compose up --build
```

### Check Status
```bash
# View running containers
docker-compose ps

# View all containers
docker ps -a
```

## Service Details

### MongoDB
- **Port:** 27017
- **Username:** admin
- **Password:** admin123
- **Database:** mern-users
- **Data Volume:** mongodb_data

### Backend API
- **Port:** 5000
- **Health Check:** http://localhost:5000/api/health
- **API Base:** http://localhost:5000/api

### Frontend
- **Port:** 3000
- **URL:** http://localhost:3000

## Connecting to Services

### Connect to MongoDB
```bash
# Using docker exec
docker exec -it mern-mongodb mongosh -u admin -p admin123

# From host machine
mongosh "mongodb://admin:admin123@localhost:27017"
```

### Access Backend Container
```bash
docker exec -it mern-backend sh
```

### Access Frontend Container
```bash
docker exec -it mern-frontend sh
```

## Environment Variables

You can modify environment variables in `docker-compose.yml`:

### MongoDB
```yaml
environment:
  MONGO_INITDB_ROOT_USERNAME: admin
  MONGO_INITDB_ROOT_PASSWORD: admin123
  MONGO_INITDB_DATABASE: mern-users
```

### Backend
```yaml
environment:
  PORT: 5000
  NODE_ENV: production
  MONGODB_URI: mongodb://admin:admin123@mongodb:27017/mern-users?authSource=admin
```

## Troubleshooting

### Services Won't Start

**Check if ports are already in use:**
```bash
# Windows
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :27017

# Mac/Linux
lsof -i :3000
lsof -i :5000
lsof -i :27017
```

**Solution:** Stop the conflicting process or change the port in `docker-compose.yml`

### Cannot Connect to MongoDB

**Check MongoDB logs:**
```bash
docker-compose logs mongodb
```

**Restart MongoDB:**
```bash
docker-compose restart mongodb
```

### Backend API Not Responding

**Check backend logs:**
```bash
docker-compose logs backend
```

**Verify MongoDB connection:**
```bash
docker exec -it mern-backend sh
# Then try to ping mongodb
ping mongodb
```

### Frontend Shows Blank Page

**Check build logs:**
```bash
docker-compose logs frontend
```

**Rebuild frontend:**
```bash
docker-compose build frontend
docker-compose up -d frontend
```

### Data Persistence

By default, MongoDB data is stored in a Docker volume named `mongodb_data`. This persists even when containers are stopped.

**View volumes:**
```bash
docker volume ls
```

**Inspect volume:**
```bash
docker volume inspect mern-stack-_mongodb_data
```

**Remove volume (deletes all data):**
```bash
docker-compose down -v
```

## Production Deployment

### Security Recommendations

1. **Change default passwords:**
   ```yaml
   environment:
     MONGO_INITDB_ROOT_USERNAME: your_secure_username
     MONGO_INITDB_ROOT_PASSWORD: your_secure_password
   ```

2. **Use environment file:**
   Create `.env` file:
   ```env
   MONGO_USERNAME=your_username
   MONGO_PASSWORD=your_password
   ```
   
   Reference in `docker-compose.yml`:
   ```yaml
   environment:
     MONGO_INITDB_ROOT_USERNAME: ${MONGO_USERNAME}
     MONGO_INITDB_ROOT_PASSWORD: ${MONGO_PASSWORD}
   ```

3. **Don't expose MongoDB port:**
   Remove from `docker-compose.yml`:
   ```yaml
   # ports:
   #   - "27017:27017"
   ```

4. **Use HTTPS:**
   Add SSL certificate configuration to nginx

5. **Limit resource usage:**
   ```yaml
   deploy:
     resources:
       limits:
         cpus: '0.5'
         memory: 512M
   ```

## Building for Production

### Build Images
```bash
docker-compose build
```

### Tag Images
```bash
docker tag mern-stack-_backend:latest your-registry/mern-backend:v1.0.0
docker tag mern-stack-_frontend:latest your-registry/mern-frontend:v1.0.0
```

### Push to Registry
```bash
docker push your-registry/mern-backend:v1.0.0
docker push your-registry/mern-frontend:v1.0.0
```

## Clean Up

### Remove All Containers
```bash
docker-compose down
```

### Remove Volumes
```bash
docker-compose down -v
```

### Remove Images
```bash
docker rmi mern-stack-_backend
docker rmi mern-stack-_frontend
docker rmi mongo:latest
docker rmi nginx:alpine
```

### Full Cleanup
```bash
# Stop and remove containers, networks, volumes
docker-compose down -v

# Remove images
docker-compose down --rmi all

# Remove all unused Docker resources
docker system prune -a --volumes
```

## Useful Docker Commands

```bash
# View disk usage
docker system df

# Clean up unused resources
docker system prune

# View network details
docker network ls
docker network inspect mern-stack-_mern-network

# Monitor container stats
docker stats

# Export/Import volumes
docker run --rm -v mongodb_data:/data -v $(pwd):/backup alpine tar czf /backup/mongodb-backup.tar.gz -C /data .
```

## Alternative: Individual Dockerfiles

You can also run each service separately:

### Backend Only
```bash
cd MERN-Stack-
docker build -f Dockerfile.backend -t mern-backend .
docker run -p 5000:5000 -e MONGODB_URI=your_mongo_uri mern-backend
```

### Frontend Only
```bash
cd client
docker build -t mern-frontend .
docker run -p 3000:80 mern-frontend
```

## Support

For issues related to Docker deployment, please open an issue on GitHub with:
- Docker version: `docker --version`
- Docker Compose version: `docker-compose --version`
- Error logs from `docker-compose logs`
- Output of `docker-compose ps`

Happy containerizing! 🐳
