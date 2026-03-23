# Inventory Management System

A full-stack web application for managing inventory items.

## Backend

- Java 17
- Spring Boot 3.1.0
- Spring Data JPA
- H2 Database

## Frontend

- React 18
- Vite
- Axios

## Setup

### Backend

1. Navigate to backend directory
2. Run `mvn spring-boot:run`
3. Wait until you see logs indicating the app started on `http://localhost:8081`

### Frontend

1. Navigate to frontend directory
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:5173`

The backend runs on http://localhost:8081

The frontend runs on http://localhost:5173 (default Vite)

> Note: Frontend API calls use `/api/*` and are proxied by Vite to `http://localhost:8081` during development.

## API Endpoints

- GET /api/items - Get all items
- POST /api/items - Create item
- PUT /api/items/{id} - Update item
- DELETE /api/items/{id} - Delete item