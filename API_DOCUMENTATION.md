# Tulips Accounting Suite - API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Most endpoints require authentication via JWT token. Include the token in the Authorization header:
```
Authorization: Bearer <your_token>
```

---

## Routes Overview

### 1. Authentication Routes (`/api/auth`)
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout (client-side token removal)

### 2. User Routes (`/api/users`)
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login (alternative endpoint)
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update current user profile
- `POST /api/users/invite` - Invite user to company

### 3. Company Routes (`/api/companies`)
- `POST /api/companies` - Create new company
- `GET /api/companies` - Get all companies for current user
- `GET /api/companies/:id` - Get company by ID
- `PUT /api/companies/:id` - Update company
- `DELETE /api/companies/:id` - Soft delete company

### 4. Account Routes (`/api`)
- `POST /api/accounts` - Create account
- `GET /api/accounts` - Get all accounts for company
- `GET /api/accounts/:id` - Get account by ID
- `PUT /api/accounts/:id` - Update account
- `DELETE /api/accounts/:id` - Delete (soft delete) account
- `POST /api/journal-entries` - Create journal entry
- `GET /api/journal-entries` - Get all journal entries

### 5. Inventory Routes (`/api`)
- `POST /api/products` - Create product
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/inventory-movements` - Create inventory movement
- `POST /api/product-categories` - Create product category
- `GET /api/product-categories` - Get all categories
- `GET /api/product-categories/:id` - Get category by ID
- `PUT /api/product-categories/:id` - Update category
- `DELETE /api/product-categories/:id` - Delete category

### 6. Invoice Routes (`/api`)
- `POST /api/sales-invoices` - Create sales invoice
- `GET /api/sales-invoices` - Get all sales invoices
- `GET /api/sales-invoices/:id` - Get sales invoice by ID
- `POST /api/purchase-bills` - Create purchase bill
- `GET /api/purchase-bills` - Get all purchase bills
- `GET /api/purchase-bills/:id` - Get purchase bill by ID
- `PUT /api/purchase-bills/:id` - Update purchase bill
- `DELETE /api/purchase-bills/:id` - Delete/void purchase bill

### 7. Party Routes (`/api/parties`)
- `POST /api/parties` - Create party (customer/supplier)
- `GET /api/parties` - Get all parties (optional query: ?type=CUSTOMER|SUPPLIER|BOTH)
- `GET /api/parties/:id` - Get party by ID
- `PUT /api/parties/:id` - Update party
- `DELETE /api/parties/:id` - Delete (soft delete) party

### 8. Settings Routes (`/api/settings`)
- `GET /api/settings` - Get company settings
- `PUT /api/settings` - Update company settings

---

## Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/tulips_accounting?schema=public"
PORT=3000
NODE_ENV=development
JWT_SECRET=your_secret_key_change_in_production
```

---

## Error Handling

All errors are returned in the following format:
```json
{
  "success": false,
  "message": "Error message here"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

