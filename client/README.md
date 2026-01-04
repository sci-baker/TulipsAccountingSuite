# Tulips Accounting Suite - Angular Frontend

This is the Angular frontend application for the Tulips Accounting Suite.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure the backend server is running on `http://localhost:3000`

3. Update the API URL in `src/environments/environment.ts` if needed:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

## Running the Application

```bash
npm start
```

The application will be available at `http://localhost:4200`

## Features

- **Authentication**: Login and registration pages
- **Dashboard**: Main dashboard with statistics
- **Navigation**: Sidebar navigation for easy access to different sections
- **Protected Routes**: Routes are protected by authentication guard

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── guards/          # Route guards (auth)
│   │   ├── interceptors/    # HTTP interceptors (auth token)
│   │   └── services/        # Core services (auth, API)
│   ├── features/
│   │   ├── auth/            # Authentication components
│   │   └── dashboard/       # Dashboard components
│   ├── app.config.ts        # App configuration
│   └── app.routes.ts        # Route definitions
└── environments/            # Environment configuration
```

## API Integration

The frontend communicates with the backend API using:
- `AuthService` - Handles authentication
- `ApiService` - Handles API calls to the backend
- HTTP Interceptor - Automatically adds JWT token to requests
