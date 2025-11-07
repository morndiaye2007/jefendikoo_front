# Jëfandikoo Backend Integration

## Overview
This document describes how the Angular frontend integrates with the Spring Boot backend API for the Jëfandikoo application.

## API Configuration
The application is configured to communicate with the Spring Boot backend at:
```
http://localhost:8080/api
```

## Services Created

### 1. ObjetsService (`src/app/services/objets/objets.service.ts`)
Handles all operations related to objects (items) in the system:
- `getObjets()` - Get all objects
- `getObjetById(id)` - Get a specific object by ID
- `createObjet(objet)` - Create a new object
- `updateObjet(id, objet)` - Update an existing object
- `deleteObjet(id)` - Delete an object

### 2. LocationsService (`src/app/services/locattions/locations.service.ts`)
Manages location data:
- `getLocations()` - Get all locations
- `getLocationById(id)` - Get a specific location
- `createLocation(location)` - Create a new location
- `updateLocation(id, location)` - Update a location
- `deleteLocation(id)` - Delete a location

### 3. AuthService (`src/app/services/auth/auth.service.ts`)
Handles user authentication:
- `login(credentials)` - User login
- `register(userData)` - User registration
- `logout()` - User logout
- `getToken()` - Get authentication token
- `isAuthenticated()` - Check if user is authenticated

### 4. UserService (`src/app/services/user/user.service.ts`)
Manages user profile and related data:
- `getUserProfile(userId)` - Get user profile
- `updateUserProfile(userId, userData)` - Update user profile
- `getUserLentObjects(userId)` - Get objects lent by user
- `getUserReservations(userId)` - Get user's reservations
- `getUserHistory(userId)` - Get user's history

## Shared Models
Created shared model interfaces to ensure consistency between frontend and backend:
- `Objet` interface (`src/app/models/objet.model.ts`)

## HTTP Interceptor
Authentication interceptor (`src/app/interceptors/auth.interceptor.ts`) automatically adds JWT tokens to requests when available.

## API Endpoints
The services communicate with the following backend endpoints:
- Auth: `/api/auth`
- Users: `/api/users`
- Objects: `/api/objets`
- Locations: `/api/locations`
- Reservations: `/api/reservations`
- Messages: `/api/messages`

## Error Handling
All services include error handling with fallback to sample data when the backend is not available, ensuring the application remains functional during development.

## Usage Example
```typescript
// In a component
constructor(private objetsService: ObjetsService) {}

ngOnInit() {
  this.objetsService.getObjets().subscribe({
    next: (data) => {
      this.objets = data;
    },
    error: (error) => {
      console.error('Error loading objects:', error);
      // Fallback to sample data
    }
  });
}
```

## Configuration
The API base URL can be easily changed in `src/app/config/api.config.ts` to point to different environments (development, staging, production).