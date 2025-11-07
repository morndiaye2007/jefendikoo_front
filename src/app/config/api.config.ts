export const API_CONFIG = {
  // Base URL for the Spring Boot backend API (Spring Boot runs on 2050 with context-path /api-webService)
  BASE_URL: 'http://localhost:2050/api-webService',
  
  // API Endpoints
  ENDPOINTS: {
    AUTH: '/auth',
    USERS: '/users',
    OBJETS: '/objets',
    LOCATIONS: '/locations',
    RESERVATIONS: '/reservations',
    MESSAGES: '/messages'
  },
  
  // Default headers (do not force Content-Type so FormData works for uploads)
  HEADERS: {
    'Accept': 'application/json'
  }
};