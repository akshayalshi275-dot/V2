# API Documentation - Client Management System (CMS)

## 📋 Overview

This document provides comprehensive API documentation for the Client Management System (CMS). The API follows RESTful principles and uses standard HTTP status codes.

## 🔐 Authentication

All API endpoints (except authentication endpoints) require JWT authentication. Include the access token in the Authorization header:

```
Authorization: Bearer <access_token>
```

### Token Types
- **Access Token**: Short-lived (15 minutes) token for API access
- **Refresh Token**: Long-lived (7 days) token for generating new access tokens

## 🌐 Base URL

```
Development: http://localhost:8080/api/v1
Production: https://your-domain.com/api/v1
```

## 📊 Standard Response Format

All API responses follow this standard format:

```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS|ERROR|VALIDATION_ERROR|NOT_FOUND|UNAUTHORIZED|FORBIDDEN|CONFLICT",
  "message": "Human-readable message",
  "data": {}, // Response data (optional)
  "errors": {} // Error details (optional)
}
```

## 🔑 Authentication Endpoints

### POST /auth/login
Authenticate user and return JWT tokens.

**Request Body:**
```json
{
  "username": "john.doe",
  "password": "password123"
}
```

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "Login successful",
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "Bearer",
    "expires_in": 900,
    "user_id": "123e4567-e89b-12d3-a456-426614174000",
    "username": "john.doe",
    "email": "john.doe@example.com",
    "full_name": "John Doe",
    "roles": ["ROLE_STAFF"],
    "permissions": ["READ", "WRITE", "UPDATE"]
  }
}
```

### POST /auth/refresh
Generate new access token using refresh token.

**Headers:**
```
Authorization: Bearer <refresh_token>
```

**Response:**
Same as login endpoint but with new access token.

### POST /auth/logout
Logout user and invalidate tokens.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "Logout successful"
}
```

## 👥 User Management Endpoints

### GET /users
Get list of users with pagination and filtering.

**Query Parameters:**
- `page` (number): Page number (default: 0)
- `size` (number): Page size (default: 20)
- `sort` (string): Sort field (default: "createdAt")
- `direction` (string): Sort direction (ASC|DESC, default: "DESC")
- `search` (string): Search term (searches in username, email, firstName, lastName)
- `isActive` (boolean): Filter by active status
- `role` (string): Filter by role name

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "Users retrieved successfully",
  "data": {
    "content": [
      {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "username": "john.doe",
        "email": "john.doe@example.com",
        "firstName": "John",
        "lastName": "Doe",
        "phone": "+1234567890",
        "isActive": true,
        "isLocked": false,
        "failedAttempts": 0,
        "lastLogin": "2026-03-19T14:30:00Z",
        "createdAt": "2026-03-15T10:00:00Z",
        "updatedAt": "2026-03-19T14:30:00Z",
        "roles": [
          {
            "id": "role-uuid",
            "name": "STAFF",
            "description": "Staff User"
          }
        ]
      }
    ],
    "totalElements": 100,
    "totalPages": 5,
    "size": 20,
    "number": 0,
    "first": true,
    "last": false
  }
}
```

### POST /users
Create a new user.

**Request Body:**
```json
{
  "username": "jane.doe",
  "email": "jane.doe@example.com",
  "password": "password123",
  "firstName": "Jane",
  "lastName": "Doe",
  "phone": "+1234567890",
  "roleIds": ["role-uuid"]
}
```

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "User created successfully",
  "data": {
    // User object (same as GET /users response)
  }
}
```

### GET /users/{id}
Get user by ID.

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "User retrieved successfully",
  "data": {
    // User object
  }
}
```

### PUT /users/{id}
Update user information.

**Request Body:**
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "phone": "+1234567890",
  "isActive": true,
  "roleIds": ["role-uuid"]
}
```

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "User updated successfully",
  "data": {
    // Updated user object
  }
}
```

### DELETE /users/{id}
Delete user (soft delete - sets isActive to false).

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "User deleted successfully"
}
```

### POST /users/{id}/unlock
Unlock a locked user account.

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "User unlocked successfully"
}
```

### POST /users/{id}/reset-password
Reset user password (admin only).

**Request Body:**
```json
{
  "newPassword": "newPassword123"
}
```

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "Password reset successfully"
}
```

## 🏢 Client Management Endpoints

### GET /clients
Get list of clients with pagination and filtering.

**Query Parameters:**
- `page`, `size`, `sort`, `direction`: Standard pagination parameters
- `search`: Search in companyName, clientCode, email, phone
- `isActive`: Filter by active status
- `industry`: Filter by industry
- `city`: Filter by city
- `country`: Filter by country

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "Clients retrieved successfully",
  "data": {
    "content": [
      {
        "id": "client-uuid",
        "companyName": "Acme Corporation",
        "clientCode": "ACM001",
        "industry": "Technology",
        "website": "https://acme.com",
        "address": "123 Main St",
        "city": "New York",
        "state": "NY",
        "country": "USA",
        "postalCode": "10001",
        "phone": "+1234567890",
        "email": "contact@acme.com",
        "taxId": "12-3456789",
        "isActive": true,
        "creditLimit": 50000.00,
        "createdAt": "2026-03-15T10:00:00Z",
        "updatedAt": "2026-03-19T14:30:00Z",
        "contacts": [
          {
            "id": "contact-uuid",
            "firstName": "John",
            "lastName": "Doe",
            "designation": "CEO",
            "email": "john.doe@acme.com",
            "phone": "+1234567890",
            "isPrimary": true,
            "isActive": true
          }
        ]
      }
    ],
    "totalElements": 50,
    "totalPages": 3,
    "size": 20,
    "number": 0,
    "first": true,
    "last": false
  }
}
```

### POST /clients
Create a new client.

**Request Body:**
```json
{
  "companyName": "New Company",
  "clientCode": "NEW001",
  "industry": "Technology",
  "website": "https://newcompany.com",
  "address": "456 Oak Ave",
  "city": "San Francisco",
  "state": "CA",
  "country": "USA",
  "postalCode": "94102",
  "phone": "+1987654321",
  "email": "info@newcompany.com",
  "taxId": "98-7654321",
  "creditLimit": 25000.00,
  "contacts": [
    {
      "firstName": "Jane",
      "lastName": "Smith",
      "designation": "CTO",
      "email": "jane.smith@newcompany.com",
      "phone": "+1987654321",
      "isPrimary": true
    }
  ]
}
```

### GET /clients/{id}
Get client by ID with all details.

### PUT /clients/{id}
Update client information.

### DELETE /clients/{id}
Delete client (soft delete).

## 📦 Product Management Endpoints

### GET /products
Get list of products with pagination and filtering.

**Query Parameters:**
- `page`, `size`, `sort`, `direction`: Standard pagination
- `search`: Search in name, productCode, description
- `category`: Filter by category
- `brand`: Filter by brand
- `isActive`: Filter by active status
- `lowStock`: Filter products with low stock

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "Products retrieved successfully",
  "data": {
    "content": [
      {
        "id": "product-uuid",
        "productCode": "PRD001",
        "name": "Laptop Pro",
        "description": "High-performance laptop",
        "category": "Electronics",
        "brand": "TechBrand",
        "unit": "Pieces",
        "sellingPrice": 999.99,
        "costPrice": 750.00,
        "stockQuantity": 50,
        "minStockLevel": 10,
        "maxStockLevel": 100,
        "isActive": true,
        "createdAt": "2026-03-15T10:00:00Z",
        "updatedAt": "2026-03-19T14:30:00Z"
      }
    ],
    "totalElements": 200,
    "totalPages": 10,
    "size": 20,
    "number": 0,
    "first": true,
    "last": false
  }
}
```

### POST /products
Create a new product.

### GET /products/{id}
Get product by ID.

### PUT /products/{id}
Update product information.

### DELETE /products/{id}
Delete product (soft delete).

## 🛠️ Service Management Endpoints

### GET /services
Get list of services with pagination and filtering.

### POST /services
Create a new service.

### GET /services/{id}
Get service by ID.

### PUT /services/{id}
Update service information.

### DELETE /services/{id}
Delete service (soft delete).

## 📋 AMC Management Endpoints

### GET /amc/contracts
Get list of AMC contracts with pagination and filtering.

### POST /amc/contracts
Create a new AMC contract.

### GET /amc/contracts/{id}
Get AMC contract by ID.

### PUT /amc/contracts/{id}
Update AMC contract.

### DELETE /amc/contracts/{id}
Delete AMC contract.

### GET /amc/contracts/expiring
Get contracts expiring within specified period.

**Query Parameters:**
- `days`: Number of days from today (default: 30)

### POST /amc/contracts/{id}/renew
Renew AMC contract.

## 📦 Inventory Management Endpoints

### GET /inventory/items
Get inventory items with pagination and filtering.

### POST /inventory/items
Add new inventory item.

### PUT /inventory/items/{id}
Update inventory item.

### GET /inventory/low-stock
Get items with low stock levels.

### POST /inventory/adjust
Adjust stock quantity.

**Request Body:**
```json
{
  "productId": "product-uuid",
  "adjustmentType": "IN|OUT",
  "quantity": 10,
  "reason": "Stock adjustment",
  "reference": "REF-001"
}
```

## 💰 Finance Management Endpoints

### GET /finance/invoices
Get list of invoices with pagination and filtering.

### POST /finance/invoices
Create a new invoice.

### GET /finance/invoices/{id}
Get invoice by ID.

### PUT /finance/invoices/{id}
Update invoice.

### DELETE /finance/invoices/{id}
Delete invoice.

### POST /finance/invoices/{id}/payment
Record payment for invoice.

**Request Body:**
```json
{
  "paymentDate": "2026-03-19",
  "amount": 1000.00,
  "paymentMethod": "CASH|BANK_TRANSFER|CHECK|CREDIT_CARD",
  "reference": "PAY-001",
  "notes": "Payment received"
}
```

### GET /finance/reports/revenue
Get revenue reports.

**Query Parameters:**
- `startDate`: Start date (YYYY-MM-DD)
- `endDate`: End date (YYYY-MM-DD)
- `groupBy`: DAY|WEEK|MONTH|YEAR

### GET /finance/reports/outstanding
Get outstanding invoices report.

## 📄 Document Management Endpoints

### GET /documents
Get list of documents with pagination and filtering.

### POST /documents/upload
Upload document.

**Request:** multipart/form-data
- `file`: File to upload
- `title`: Document title
- `category`: Document category
- `description`: Document description
- `accessLevel`: PUBLIC|PRIVATE|RESTRICTED

### GET /documents/{id}/download
Download document.

### DELETE /documents/{id}
Delete document.

## 📊 Reports & Dashboard Endpoints

### GET /dashboard/stats
Get dashboard statistics.

**Response:**
```json
{
  "timestamp": "2026-03-19T15:30:00Z",
  "status": "SUCCESS",
  "message": "Dashboard stats retrieved successfully",
  "data": {
    "totalClients": 150,
    "activeClients": 142,
    "totalProducts": 200,
    "activeProducts": 195,
    "totalAMCContracts": 75,
    "activeAMCContracts": 68,
    "totalInvoices": 500,
    "paidInvoices": 450,
    "outstandingAmount": 25000.00,
    "monthlyRevenue": 150000.00,
    "expiringContracts": 5
  }
}
```

### GET /reports/clients
Generate client report (Excel/CSV).

**Query Parameters:**
- `format`: EXCEL|CSV
- `startDate`: Start date
- `endDate`: End date

### GET /reports/invoices
Generate invoice report.

### GET /reports/amc
Generate AMC report.

## 🚨 Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 500 | Internal Server Error |

## 🔒 Rate Limiting

API requests are limited to 100 requests per minute per IP address.

## 📝 Notes

- All dates are in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ)
- All monetary values are in decimal format with 2 decimal places
- UUID format is used for all entity IDs
- Soft delete is implemented for major entities (isActive flag)
- Audit trails are maintained for all CRUD operations

---

**Version**: 1.0.0  
**Last Updated**: 2026-03-19  
**API Version**: v1
