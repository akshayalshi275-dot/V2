# User Manual - Client Management System (CMS)

## 📋 Table of Contents

1. [System Overview](#system-overview)
2. [Getting Started](#getting-started)
3. [Authentication](#authentication)
4. [Dashboard](#dashboard)
5. [User Management](#user-management)
6. [Client Management](#client-management)
7. [Product & Services](#product--services)
8. [AMC Management](#amc-management)
9. [Inventory Management](#inventory-management)
10. [Finance Module](#finance-module)
11. [Document Management](#document-management)
12. [Reports & Analytics](#reports--analytics)
13. [Settings](#settings)
14. [Troubleshooting](#troubleshooting)

---

## 🔍 System Overview

The Client Management System (CMS) is a comprehensive web-based application designed to help IT service companies manage their clients, products, services, contracts, and financial operations efficiently.

### Key Features
- **User Management**: Role-based access control with secure authentication
- **Client Management**: Complete client lifecycle management with contact tracking
- **Product & Services**: Catalog management with pricing and inventory
- **AMC Management**: Annual Maintenance Contract lifecycle with renewal tracking
- **Inventory**: Stock management with vendor tracking
- **Finance**: Invoicing, payment tracking, and financial reporting
- **Document Management**: Secure file storage with version control
- **Reports & Analytics**: Comprehensive reporting and dashboard

### User Roles
- **ADMIN**: Full system access including user management
- **STAFF**: Access to most features except user management
- **VIEWER**: Read-only access to view data

---

## 🚀 Getting Started

### System Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Stable internet connection
- Valid user credentials

### Accessing the System
1. Open your web browser
2. Navigate to the system URL (e.g., `https://cms.yourcompany.com`)
3. Enter your username and password
4. Click "Login"

### First Time Login
1. You'll receive login credentials from your system administrator
2. On first login, you'll be prompted to change your password
3. Set up your security questions for password recovery

---

## 🔐 Authentication

### Login Process
1. Enter your username or email address
2. Enter your password
3. Click "Login" or press Enter
4. If credentials are correct, you'll be redirected to the dashboard

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### Session Management
- Sessions automatically expire after 15 minutes of inactivity
- You can manually logout by clicking the logout button
- Remember me option extends session to 7 days

### Password Recovery
1. Click "Forgot Password" on the login page
2. Enter your registered email address
3. Check your email for reset instructions
4. Follow the link to reset your password

---

## 📊 Dashboard

The dashboard provides an overview of key business metrics and quick access to important functions.

### Dashboard Components

#### Key Metrics Cards
- **Total Clients**: Number of active clients
- **Active Contracts**: Current AMC contracts
- **Pending Invoices**: Unpaid invoices
- **Monthly Revenue**: Current month's revenue
- **Expiring Contracts**: Contracts expiring soon
- **Low Stock Items**: Products below minimum stock

#### Quick Actions
- **Add New Client**: Quick client creation
- **Create Invoice**: Generate new invoice
- **Add Product**: Add new product to catalog
- **Create AMC Contract**: Start new contract

#### Recent Activities
- Recent client additions
- Latest invoice payments
- Recent contract renewals
- Latest inventory updates

#### Charts and Graphs
- **Revenue Trend**: Monthly revenue visualization
- **Client Distribution**: Industry-wise client breakdown
- **Contract Status**: Active vs expired contracts
- **Payment Status**: Paid vs unpaid invoices

---

## 👥 User Management (Admin Only)

### Managing Users

#### Adding a New User
1. Navigate to **Users** section
2. Click **"Add New User"**
3. Fill in user details:
   - Username
   - Email address
   - First and last name
   - Phone number
   - Role assignment
4. Set initial password
5. Click **"Save"**

#### Editing User Information
1. Go to **Users** section
2. Find the user in the list
3. Click **"Edit"** next to the user
4. Modify required fields
5. Click **"Update"**

#### Managing User Roles
1. Select the user
2. Click **"Manage Roles"**
3. Assign or remove roles
4. Click **"Save Changes"**

#### User Status Management
- **Activate/Deactivate**: Enable or disable user accounts
- **Lock/Unlock**: Lock accounts for security reasons
- **Reset Password**: Force password change on next login

---

## 🏢 Client Management

### Adding a New Client
1. Navigate to **Clients** section
2. Click **"Add New Client"**
3. Fill in client information:
   - Company name
   - Client code (auto-generated or manual)
   - Industry type
   - Contact information
   - Address details
   - Credit limit
4. Add primary contacts
5. Click **"Save"**

### Managing Client Contacts
1. Select the client
2. Go to **Contacts** tab
3. Click **"Add Contact"**
4. Fill in contact details:
   - Name
   - Designation
   - Email and phone
   - Mark as primary if needed
5. Click **"Save"**

### Client Search and Filtering
- **Search**: Search by company name, client code, or email
- **Filter**: By industry, city, country, or active status
- **Sort**: By creation date, company name, or last activity

### Client Actions
- **View Details**: See complete client information
- **Edit**: Modify client details
- **Add Note**: Add internal notes about client
- **View History**: See all interactions and changes
- **Export**: Export client data to Excel/CSV

---

## 📦 Product & Services

### Product Management

#### Adding Products
1. Go to **Products** section
2. Click **"Add Product"**
3. Enter product details:
   - Product code
   - Name and description
   - Category and brand
   - Unit of measurement
   - Selling and cost price
   - Stock levels
4. Click **"Save"**

#### Stock Management
- **Current Stock**: View available quantity
- **Low Stock Alert**: Products below minimum level
- **Stock Adjustment**: Manual stock updates
- **Stock History**: Track all stock movements

#### Product Search
- Search by name, code, or category
- Filter by brand or stock status
- Sort by price or stock quantity

### Service Management

#### Adding Services
1. Navigate to **Services** section
2. Click **"Add Service"**
3. Fill service details:
   - Service code
   - Name and description
   - Category
   - Pricing (hourly or fixed)
   - Duration estimate
4. Click **"Save"**

#### Service Catalog
- View all available services
- Filter by category
- Update pricing information
- Archive unused services

---

## 📋 AMC Management

### Creating AMC Contracts
1. Go to **AMC** section
2. Click **"New Contract"**
3. Select client
4. Fill contract details:
   - Contract title
   - Description
   - Start and end dates
   - Total amount
   - Payment frequency
   - Auto-renewal settings
5. Add covered products/services
6. Click **"Create"**

### Contract Management
- **Active Contracts**: View all current contracts
- **Expiring Soon**: Contracts ending within 30 days
- **Renewal Tracking**: Monitor renewal status
- **Service History**: Track services provided

### Contract Actions
- **Renew**: Extend contract period
- **Terminate**: End contract early
- **Update Terms**: Modify contract conditions
- **Generate Invoice**: Create billing invoice
- **Add Service**: Record service provided

---

## 📦 Inventory Management

### Stock Overview
- **Current Stock Levels**: Real-time inventory status
- **Low Stock Alerts**: Products needing reorder
- **Stock Value**: Total inventory value
- **Vendor Information**: Supplier details

### Stock Operations
- **Stock In**: Receive new inventory
- **Stock Out**: Issue inventory to clients
- **Adjustments**: Manual stock corrections
- **Transfer**: Move stock between locations

### Vendor Management
- **Add Vendor**: Supplier information
- **Purchase Orders**: Track orders
- **Vendor Performance**: Evaluate suppliers
- **Price Comparison**: Compare vendor pricing

---

## 💰 Finance Module

### Invoice Management

#### Creating Invoices
1. Go to **Finance** → **Invoices**
2. Click **"New Invoice"**
3. Select client
4. Add invoice items:
   - Products or services
   - Quantities and prices
   - Discounts if applicable
5. Set payment terms
6. Click **"Generate Invoice"**

#### Invoice Status Tracking
- **Draft**: Invoice being prepared
- **Sent**: Invoice sent to client
- **Paid**: Payment received
- **Overdue**: Payment past due date
- **Cancelled**: Invoice cancelled

#### Payment Recording
1. Select invoice
2. Click **"Record Payment"**
3. Enter payment details:
   - Amount paid
   - Payment date
   - Payment method
   - Reference number
4. Click **"Save"**

### Financial Reports
- **Revenue Reports**: Income by period
- **Outstanding Invoices**: Unpaid amounts
- **Client Aging**: Payment delays by client
- **Tax Reports**: Tax calculations and filings

---

## 📄 Document Management

### Document Upload
1. Navigate to **Documents** section
2. Click **"Upload Document"**
3. Select file from computer
4. Enter document details:
   - Title and description
   - Category
   - Access level
   - Tags for searching
5. Click **"Upload"**

### Document Types
- **Contracts**: AMC agreements, service contracts
- **Invoices**: Generated invoices and receipts
- **Proposals**: Client proposals and quotes
- **Technical**: Manuals, specifications
- **Legal**: Legal documents and compliance

### Document Security
- **Access Control**: Role-based document access
- **Version Control**: Track document versions
- **Audit Trail**: Log all document activities
- **Encryption**: Secure document storage

---

## 📈 Reports & Analytics

### Dashboard Reports
- **Executive Summary**: High-level business overview
- **KPI Metrics**: Key performance indicators
- **Trend Analysis**: Business trends over time
- **Comparative Analysis**: Period comparisons

### Standard Reports
- **Client Reports**: Client demographics and activity
- **Financial Reports**: Revenue, expenses, profits
- **Inventory Reports**: Stock levels and movements
- **Service Reports**: Service delivery metrics

### Custom Reports
- **Report Builder**: Create custom reports
- **Filters and Parameters**: Customize report data
- **Export Options**: Excel, CSV, PDF formats
- **Scheduled Reports**: Automated report delivery

---

## ⚙️ Settings

### User Profile Settings
- **Personal Information**: Update contact details
- **Password Change**: Update login credentials
- **Security Settings**: Two-factor authentication
- **Notification Preferences**: Email and in-app alerts

### System Settings (Admin)
- **Company Information**: Business details
- **System Configuration**: Application settings
- **Email Settings**: SMTP configuration
- **Backup Settings**: Data backup preferences

### Integration Settings
- **API Configuration**: External system connections
- **Payment Gateway**: Payment processor setup
- **Email Templates**: Customize communication
- **Import/Export**: Data migration tools

---

## 🔧 Troubleshooting

### Common Issues

#### Login Problems
- **Forgot Password**: Use password recovery option
- **Account Locked**: Contact administrator
- **Browser Issues**: Clear cache and cookies
- **Network Problems**: Check internet connection

#### Performance Issues
- **Slow Loading**: Check internet speed
- **Page Errors**: Refresh the page
- **Data Not Loading**: Check system status
- **File Upload Issues**: Check file size limits

#### Data Issues
- **Missing Data**: Check filters and search
- **Incorrect Calculations**: Verify data entry
- **Export Problems**: Check file permissions
- **Sync Issues**: Manual data refresh

### Getting Help
- **User Guide**: Refer to this manual
- **Help Desk**: Contact support team
- **System Admin**: Report technical issues
- **Training Materials**: Available in system

### Contact Information
- **Technical Support**: support@yourcompany.com
- **System Administrator**: admin@yourcompany.com
- **Emergency Contact**: +1-234-567-8900

---

## 📞 Support

For additional assistance:
1. Check the system help section
2. Contact your system administrator
3. Submit a support ticket
4. Call the help desk

### Training Resources
- **Video Tutorials**: Step-by-step guides
- **Webinars**: Live training sessions
- **Documentation**: Technical manuals
- **FAQ**: Common questions and answers

---

**Document Version**: 1.0.0  
**Last Updated**: 2026-03-19  
**Next Review**: 2026-06-19
