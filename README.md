# Client Management System (CMS)

A comprehensive enterprise-grade Client Management System for IT service companies.

## 🏗️ Architecture

- **Frontend**: Angular 17 (Standalone Components) + Tailwind CSS + RxJS + Vite
- **Backend**: Spring Boot 3.x (Java 17+)
- **Database**: MySQL
- **Authentication**: JWT + Role-Based Access Control (RBAC)
- **Testing**: Playwright MCP (E2E + UI Automation)
- **Real-time**: WebSocket

## 📁 Project Structure

```
├── frontend/                # Angular App
├── backend/                 # Spring Boot App
├── tests/                   # Playwright MCP Automation
├── docs/                    # Auto-generated documentation
│
├── progress.md              # Daily development tracking
├── api.md                   # API documentation (human-readable)
├── sql.md                   # DB schema + queries
├── usermanual.md            # End-user guide
│
├── docker-compose.yml
├── README.md
```

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Docker (optional)

### Development Setup

1. **Backend Setup**
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Database Setup**
   ```bash
   mysql -u root -p < docs/database-setup.sql
   ```

## 📦 Core Modules

1. **User Management** - Authentication, roles, profiles
2. **Client Management** - CRUD, search, categorization
3. **Product & Services** - Catalog, pricing, stock
4. **AMC Management** - Contracts, renewals, alerts
5. **Inventory** - Stock tracking, vendors
6. **Finance** - Invoices, payments, reports
7. **Document Management** - File handling, version control
8. **Reports & Dashboard** - Analytics, KPIs

## 🔐 Security Features

- JWT Authentication (Access + Refresh tokens)
- Role-Based Access Control (ADMIN, STAFF, VIEWER)
- Password encryption (BCrypt)
- Account lock after failed attempts
- Audit logging
- Input sanitization
- CORS configuration
- Rate limiting

## 🧪 Testing

E2E tests using Playwright MCP:
- Login flow
- User creation
- Client CRUD operations
- AMC lifecycle
- Invoice/payment flow

```bash
cd tests
npx playwright test
```

## 🐳 Docker Support

Docker configuration has been removed from this project. Please use manual deployment instructions.

## 📋 Manual Deployment

### Backend
```bash
cd backend
./mvnw clean package
java -jar target/client-management-system-0.0.1-SNAPSHOT.jar
```

### Frontend
```bash
cd frontend
npm run build
# Serve dist/cms-frontend/ with any web server
```

## 📚 Documentation

- [API Documentation](api.md)
- [Database Schema](sql.md)
- [User Manual](usermanual.md)
- [Development Progress](progress.md)

## 🔄 CI/CD

Automated pipeline with:
- Code quality checks
- Automated testing
- Security scanning
- Docker deployment

## 📞 Support

For technical support and documentation, refer to the [user manual](usermanual.md).

---

**Version**: 1.0.0  
**Last Updated**: 2026-03-19
