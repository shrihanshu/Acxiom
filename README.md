# Event Management System

A comprehensive technical event management system built with Next.js, TypeScript, Shadcn UI, and Tailwind CSS. Features role-based access control for Admin, Vendor, and User roles with complete event management capabilities.

## Features

### Authentication System
- **Admin Login**: User ID: `Admin`, Password: `Admin`
- **Vendor Login**: User ID: `Vendor`, Password: `Vendor` (with category selection)
- **User Login**: User ID: `User`, Password: `User`
- Password masking for security
- Session management with localStorage

### Admin Features (Admin Access Only)
- **Maintenance Menu**
  - Add/Update Memberships (6 months, 1 year, 2 years duration)
  - User Management
  - Vendor Management
- **Reports & Transactions**
  - View all system reports
  - Track all transactions

### Vendor Features
- **Item Management**
  - View your products
  - Add new items with details (name, price, image)
  - Update/Delete products
- **Product Status** tracking
- **Transaction History**
- **User Request** handling

### User Features
- **Vendor Browsing** by category
  - Catering
  - Florist
  - Decoration
  - Lighting
- **Shopping Cart**
  - Add products with quantity selection
  - Update quantities
  - Remove items
  - View grand total
- **Checkout Process**
  - Customer details form
  - Payment method selection (Cash/UPI)
  - Order confirmation
- **Guest List Management**
- **Order Status Tracking**

## Design Features

- Dark Theme by default using Shadcn UI
- Responsive Design for all screen sizes
- Modern UI Components with smooth animations
- Chart/Flow Navigation available on all pages
- Form Validations on all input forms
- Radio Buttons: Only one selection allowed
- Checkboxes: Checked = Yes, Unchecked = No

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd event-management-system
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## Default Login Credentials

### Admin
- **User ID**: Admin
- **Password**: Admin

### Vendor
- **User ID**: Vendor
- **Password**: Vendor
- **Category**: Choose from dropdown (Catering, Florist, Decoration, Lighting)

### User
- **User ID**: User
- **Password**: User

## 🛠️ Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn UI
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **State Management**: React Context API

##  Key Implementation Details

### Form Validations
- All forms include required field validation
- Email format validation
- Number/price input validation
- Proper error messages displayed

### Session Management
- User authentication persisted in localStorage
- Automatic session restoration on page reload
- Secure logout functionality clearing all session data

### Shopping Cart
- Persistent cart data across sessions
- Real-time total calculation
- Quantity management with instant updates
- Clear all functionality

### Membership Management
- Add new memberships with duration selection
- Update existing memberships by number
- Extend or cancel membership options
- Default 6-month selection

##  Application Flow

1. **Index Page** → Role Selection (Admin/Vendor/User)
2. **Login** → Role-specific authentication
3. **Dashboard** → Role-based features and navigation
4. **Features** → Complete workflow as per user role
5. **Logout** → Return to Index page

##  Chart Navigation

Every page includes a "Chart" button that displays the complete application flow, helping users understand navigation and available features.


