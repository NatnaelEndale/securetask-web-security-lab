# SecureTask — Application Architecture

## 1. Overview

SecureTask is a full-stack task management application
developed as a web application engineering and
cybersecurity learning lab.

The application follows a layered backend architecture
with a JavaScript frontend communicating with a REST API.

## 2. Technology Stack

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | HTML5 | Application structure |
| Frontend | CSS3 | Layout and styling |
| Frontend | JavaScript | UI behavior and API communication |
| API Client | JavaScript Fetch API | HTTP communication |
| Backend | Python | Application implementation |
| Web Framework | FastAPI | REST API and request handling |
| Validation | Pydantic | Request and response validation |
| Application Layer | Task Service | Business logic |
| Data Access Layer | Task Repository | Database operations |
| ORM | SQLAlchemy | Object-relational mapping |
| Database | PostgreSQL | Persistent data storage |
| Migrations | Alembic | Database schema management |

## 3. High-Level Architecture

The application consists of two main parts:

- Frontend: Runs in the user's browser.
- Backend: Processes API requests and manages persistent data.

The frontend communicates with the backend through HTTP
requests using JSON.

```mermaid
flowchart TD
    U[User]
    B[Browser]
    F[HTML CSS JavaScript]
    A[Frontend API Client]
    API[FastAPI REST API]
    S[Task Service]
    R[Task Repository]
    ORM[SQLAlchemy ORM]
    DB[(PostgreSQL)]

    U --> B
    B --> F
    F --> A
    A <-->|HTTP / JSON| API
    API --> S
    S --> R
    R --> ORM
    ORM --> DB
```

## 4. Frontend Architecture

The frontend uses HTML, CSS, and vanilla JavaScript.

| File | Responsibility |
|---|---|
| index.html | Application structure |
| styles.css | Styling and responsive layout |
| app.js | UI state, rendering, events, and task interactions |
| api.js | HTTP requests and API response handling |

Frontend responsibilities:
- Display tasks retrieved from the backend.
- Create, edit, complete, restore, and delete tasks.
- Search and filter tasks.
- Display loading and error messages.
- Validate user input.
- Communicate with the backend through the API client.

PostgreSQL, accessed through the backend, is the persistent source of truth. The frontend does not use localStorage for task persistence.

## 5. Backend Architecture

The backend follows a layered architecture.

### 5.1 API Layer

Location: `backend/app/api/`

- Defines REST API endpoints.
- Receives HTTP requests.
- Validates request data.
- Invokes application services.
- Returns HTTP responses.

### 5.2 Service Layer

Location: `backend/app/services/`

- Implements task business logic.
- Coordinates repository operations.
- Handles application-level errors.
- Remains independent of HTTP and database details.

### 5.3 Repository Layer

Location: `backend/app/repositories/`

- Performs database operations.
- Creates, retrieves, updates, and deletes tasks.
- Maps database objects to domain records.

### 5.4 Database Layer

Location: `backend/app/database/`

- Configures SQLAlchemy connectivity.
- Manages database sessions.
- Provides request-scoped database dependencies.
- Defines the declarative base.

### 5.5 ORM and Domain Models

Location: `backend/app/models/`

The ORM model maps task objects to the PostgreSQL `tasks` table.

The domain model remains separate from the ORM model, separating application data from database persistence details.

## 6. API Design

Base path: `/api/v1`

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| GET | `/health` | Check API health | 200 |
| POST | `/tasks` | Create a task | 201 |
| GET | `/tasks` | Retrieve all tasks | 200 |
| GET | `/tasks/{task_id}` | Retrieve one task | 200 |
| PATCH | `/tasks/{task_id}` | Update a task | 200 |
| DELETE | `/tasks/{task_id}` | Delete a task | 204 |

The API uses JSON request and response bodies, except where an operation intentionally returns no body, such as successful deletion.

## 7. Database Architecture

Database: PostgreSQL

Main table: `tasks`

| Column | Description |
|---|---|
| id | Unique task identifier |
| title | Task title |
| description | Task description |
| completed | Task completion status |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |

SQLAlchemy manages database operations. Alembic manages database schema migrations.

Database credentials are supplied through environment variables and are not committed to version control.

## 8. Request and Data Flow

Example: Creating a task.

1. The user submits the task form in the browser.
2. `app.js` calls the frontend API client.
3. `api.js` sends a POST request to `/api/v1/tasks`.
4. FastAPI receives and validates the request.
5. The API layer invokes the Task Service.
6. The service calls the Task Repository.
7. The repository uses SQLAlchemy to persist the task.
8. PostgreSQL stores the task.
9. The API returns the created task as JSON.
10. The frontend updates its state and renders the result.

## 9. Development and Deployment Architecture

### 9.1 Development Environment

The application is currently developed and integrated on the physical Ubuntu host.

| Component | Address |
|---|---|
| Frontend | `http://127.0.0.1:5500` |
| FastAPI | `http://127.0.0.1:8000` |
| PostgreSQL | `127.0.0.1:5432` |

The frontend and backend use different origins during development. FastAPI therefore uses CORS configuration to permit the configured frontend origin.

CORS origins are configured through the `FRONTEND_ORIGINS` environment variable.

### 9.2 Planned Deployment Environment

The planned deployment uses the Ubuntu Server VM.

- Nginx serves the frontend.
- Nginx reverse-proxies `/api/` requests to FastAPI.
- FastAPI listens on the server's loopback interface.
- PostgreSQL remains accessible locally to the backend.
- Kali Linux is used for authorized security testing.

In this arrangement, the browser accesses the frontend and API through the same origin. A separate cross-origin CORS configuration is therefore not required.

Deployment and reverse-proxy configuration are separate work and must be verified before being considered complete.

## 10. Security Considerations and Current Limitations

### Implemented

- User-provided task content is rendered using safe DOM text operations rather than unsafe HTML insertion.
- Pydantic validates API request data.
- Database credentials are kept outside tracked source files.
- Database access is managed through backend sessions.
- CORS restricts browser cross-origin access to configured origins.

### Not Yet Implemented

- User registration and authentication.
- Authentication-based authorization.
- Per-user task ownership and access controls.
- CSRF protection for a future authenticated cookie-based design.
- Production HTTPS and deployment hardening.

These capabilities will be addressed in subsequent security assessment and hardening work.
