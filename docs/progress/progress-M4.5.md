# SecureTask — Milestone M4.5 Progress Report

## Milestone Information

Milestone: M4.5 — Frontend–Backend Integration

Branch: feature/m4.5-frontend-backend-integration

Status: Implementation and testing complete.
Documentation and Git integration pending.

---

## 1. Objective

Integrate the frontend application with the FastAPI backend
and replace browser-based localStorage persistence with
PostgreSQL-backed API communication.

The objective was to verify the complete task-management
workflow through the frontend, backend API, and database.

## 2. Architecture Review

Reviewed the existing frontend and backend implementations.

Identified and addressed the differences between:
- Frontend localStorage-based persistence.
- Backend integer task identifiers.
- Backend request and response schemas.
- Frontend and backend development origins.

Established the local development architecture:

- Frontend: http://127.0.0.1:5500
- FastAPI: http://127.0.0.1:8000
- PostgreSQL: 127.0.0.1:5432

## 3. CORS and Configuration

Implemented configurable frontend origins in:

- backend/app/core/config.py
- backend/.env.example
- backend/app/main.py

The allowed development origin is configured through
the FRONTEND_ORIGINS environment variable.

Verification:
- Allowed frontend origin passed CORS preflight.
- Disallowed origin was rejected.
- API responses included the expected CORS headers.
- The actual backend environment file remains excluded from Git.

## 4. Frontend API Client

Created:

- frontend/api.js

Implemented API operations for:
- Retrieving all tasks.
- Retrieving an individual task.
- Creating tasks.
- Updating tasks.
- Deleting tasks.

The API client handles HTTP responses, including HTTP 204
responses that do not contain a response body.

## 5. Frontend Integration

Updated:

- frontend/index.html
- frontend/app.js

Changes:
- Corrected the task form placement inside the body.
- Aligned frontend input limits with backend validation.
- Loaded the API client before the application script.
- Removed localStorage-based task persistence.
- Integrated task creation and retrieval.
- Integrated task updates and editing.
- Integrated task completion and restoration.
- Integrated task deletion.
- Added request-in-progress protection for task operations.

## 6. Loading and Error Handling

Implemented loading and error states for initial task retrieval.

Added error handling for task creation and other task operations.

Verified:
- The frontend displays an appropriate error when the backend
  is unavailable during initial loading.
- Failed task creation does not falsely indicate success.
- The application recovers after the backend is restarted.

## 7. End-to-End Testing

The following workflows were tested:

### Task Operations
- Create a task.
- Retrieve tasks.
- Refresh the frontend and verify persistence.
- Edit an existing task.
- Mark a task as completed.
- Restore a completed task.
- Delete a task.

### Search and Filtering
- Search by task title.
- Search by task description.
- Filter all tasks.
- Filter active tasks.
- Filter completed tasks.
- Verify the no-results state.

### Input Validation
- Empty task title.
- Whitespace-only task title.
- Valid title with an empty description.
- Title exceeding 120 characters.
- Description exceeding 2000 characters.

### Failure and Recovery
- Backend unavailable during initial page loading.
- Backend unavailable during task creation.
- Successful recovery after restarting the backend.

All reported end-to-end checks passed.

## 8. Architecture After Integration

The application now follows this request flow:

Browser
  |
  v
Frontend application (HTML, CSS, JavaScript)
  |
  v
Frontend API client (fetch)
  |
  v
FastAPI routes
  |
  v
Service layer
  |
  v
Repository layer
  |
  v
SQLAlchemy ORM
  |
  v
PostgreSQL database

## 9. Known Limitations and Future Work

The following capabilities are not part of M4.5:

- User registration and authentication.
- Authorization and per-user task ownership.
- Production deployment of the integrated application.
- HTTPS and production server hardening.

The frontend API base URL currently targets the local
development backend. It must be made suitable for the
deployment environment before deploying the integrated
application to the Ubuntu Server VM.

CORS is a browser-enforced cross-origin policy. It is not
a substitute for authentication, authorization, or network
access controls.

## 10. Acceptance Criteria

- [x] Frontend communicates with the FastAPI backend.
- [x] CORS is configured for local development.
- [x] API client supports task CRUD operations.
- [x] localStorage task persistence is removed.
- [x] Tasks persist through PostgreSQL.
- [x] Loading and error states are implemented.
- [x] Backend failure and recovery are tested.
- [x] Search and filtering are verified.
- [x] Input validation is verified.
- [x] End-to-end task workflow is verified.
- [ ] Documentation review and Git integration.

## 11. Conclusion

M4.5 establishes a working integration between the frontend,
FastAPI backend, and PostgreSQL database.

The complete task-management workflow has been verified
through the browser interface.

The next milestone is M5 — Security Assessment.
