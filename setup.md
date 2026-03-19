# Setup Instructions - Client Management System (CMS)

## 🚀 Quick Setup Guide

### Prerequisites
- **Java 17+** - For backend
- **Node.js 18+** - For frontend  
- **MySQL 8.0+** - Database
- **Maven 3.8+** - Backend build tool
- **Git** - Version control

---

## 📦 Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
# Maven will automatically download dependencies
./mvnw clean install
```

### 3. Database Setup
```sql
-- Create database
CREATE DATABASE cms_db;

-- Use database
USE cms_db;

-- Run the schema from docs/sql.md
-- Or import the provided SQL file
```

### 4. Configure Application
Edit `src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/cms_db
    username: your_mysql_username
    password: your_mysql_password
```

### 5. Run Backend
```bash
./mvnw spring-boot:run
```

Backend will be available at: `http://localhost:8080`

---

## 🎨 Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Edit `src/environments/environment.ts` if needed:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/v1',
  enableDebug: true
};
```

### 4. Run Frontend
```bash
# Development mode
npm run dev

# Or
ng serve --open
```

Frontend will be available at: `http://localhost:4200`

---

## 🐳 Docker Setup (Removed)

Docker configuration has been removed from this project. Please use manual setup instructions above.

---

## 📋 Manual Deployment Instructions

### Backend Deployment
1. Build the JAR file:
```bash
cd backend
./mvnw clean package
```

2. Run the application:
```bash
java -jar target/client-management-system-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
1. Build for production:
```bash
cd frontend
npm run build
```

2. Serve with any web server (nginx, Apache, etc.) from `dist/cms-frontend/` directory

---

## 🔧 Troubleshooting Common Issues

### Backend Issues

#### Lombok Not Working
```bash
# Ensure Maven annotation processor is configured
./mvnw clean compile
```

#### Database Connection Issues
- Verify MySQL is running
- Check database name and credentials
- Ensure user has proper permissions

#### Port Conflicts
- Change port in `application.yml`
- Or kill process using the port:
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

### Frontend Issues

#### Node Modules Issues
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### TypeScript Errors
```bash
# Rebuild TypeScript
npm run build
```

#### Tailwind CSS Issues
```bash
# Rebuild CSS
npm run build:css
```

#### Angular CLI Issues
```bash
# Update Angular CLI
npm install -g @angular/cli@latest
```

---

## 📋 Verification Checklist

### Backend Verification
- [ ] Maven builds successfully
- [ ] Database connection works
- [ ] Spring Boot starts without errors
- [ ] API endpoints are accessible
- [ ] JWT authentication works

### Frontend Verification
- [ ] Node modules installed
- [ ] Angular CLI works
- [ ] Application builds successfully
- [ ] Tailwind CSS styles load
- [ ] Routes work correctly

### Integration Verification
- [ ] Frontend can connect to backend
- [ ] Login functionality works
- [ ] API calls are successful
- [ ] Authentication flow works

---

## 🚀 First Run

### 1. Start MySQL Database
```bash
# Windows
net start mysql

# Linux/Mac
sudo systemctl start mysql
```

### 2. Create Database and Tables
```sql
mysql -u root -p < docs/database-setup.sql
```

### 3. Start Backend
```bash
cd backend
./mvnw spring-boot:run
```

### 4. Start Frontend
```bash
cd frontend
npm run dev
```

### 5. Test Application
1. Open browser to `http://localhost:4200`
2. Navigate to login page
3. Use default admin credentials (created in database setup)
4. Verify dashboard loads

---

## 📚 Development Workflow

### Making Changes
1. **Backend**: Restart Spring Boot after changes
2. **Frontend**: Angular CLI auto-reloads on save
3. **Database**: Use migration scripts for schema changes

### Code Quality
- **Backend**: Maven enforces code quality
- **Frontend**: ESLint and TypeScript enforce quality
- **Testing**: Unit tests and E2E tests available

### Debugging
- **Backend**: Use IDE debugger or log statements
- **Frontend**: Use browser dev tools
- **Database**: Use MySQL Workbench or similar

---

## 🔐 Default Credentials

After database setup, default admin user:
- **Username**: admin
- **Password**: admin123
- **Role**: ADMIN

---

## 📞 Support

If you encounter issues:

1. Check this troubleshooting guide
2. Review error logs in console
3. Verify all prerequisites are met
4. Check GitHub issues for known problems

---

**Happy Coding! 🎉**
