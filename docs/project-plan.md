# SecureTask — Project Plan

## Project Methodology

Milestone-based development.

Each milestone must be implemented, tested,
documented, and verified before proceeding.

## Phase 0 — Preparation and Planning

Tasks:
- Define project objectives.
- Select technology stack.
- Design application architecture.
- Create GitHub repository.
- Establish project structure.
- Prepare documentation.

Milestone M0:
Project specification and repository established.

## Phase 1 — Infrastructure and Hosting

Tasks:
- Create Ubuntu Server VM.
- Configure VM resources.
- Configure Host-only and NAT networking.
- Install and configure SSH.
- Install Nginx.
- Configure UFW.
- Deploy a static HTML page.
- Test HTTP communication.

Milestone M1:
Web server accessible from the host and lab network.

## Phase 2 — Frontend Development

Tasks:
- Build HTML structure.
- Implement CSS styling.
- Add JavaScript functionality.
- Implement task management interface.
- Implement task CRUD interactions.
- Implement search and filtering.
- Validate user input.
- Test responsive layouts.

Milestone M2:
Functional frontend prototype.

## Phase 3 — Backend Development

Tasks:
- Configure Python environment.
- Set up FastAPI.
- Implement REST endpoints.
- Implement application logic.
- Implement request and response validation.
- Implement backend unit and API integration tests.

Milestone M3:
Working backend and REST API.

## Phase 4 — Database Integration

Tasks:
- Install PostgreSQL.
- Design relational schema.
- Create database tables and constraints.
- Connect FastAPI to PostgreSQL.
- Implement database repository operations.
- Configure SQLAlchemy sessions.
- Configure Alembic migrations.
- Verify data persistence.
- Test database integration.

Milestone M4:
Backend integrated with PostgreSQL.

## Phase 4.5 — Frontend–Backend Integration

Tasks:
- Review frontend and backend architecture.
- Configure frontend API connectivity.
- Configure development CORS origins.
- Implement a JavaScript API client.
- Replace localStorage task persistence with API communication.
- Integrate task creation and retrieval.
- Integrate task updates, completion, restoration, and deletion.
- Implement loading and error states.
- Test backend failure and recovery behavior.
- Perform end-to-end integration testing.
- Update architecture and progress documentation.

Milestone M4.5:
Frontend and backend integrated and verified through
the complete PostgreSQL-backed task management workflow.

## Phase 5 — Security Assessment

Tasks:
- Reconnaissance.
- HTTP request inspection.
- Authentication and authorization assessment.
- SQL Injection testing.
- XSS testing.
- IDOR/BOLA testing.
- CSRF assessment where applicable.
- Security misconfiguration testing.
- Document findings and evidence.

Milestone M5:
Documented security assessment.

Note:
Security testing must distinguish between controls
that are implemented, controls that are absent,
and vulnerabilities that are actually exploitable.

## Phase 6 — Remediation and Hardening

Tasks:
- Fix identified vulnerabilities.
- Implement secure coding practices.
- Implement and improve authentication and authorization.
- Enforce appropriate access controls.
- Harden database configuration.
- Harden Nginx.
- Configure security headers.
- Retest identified vulnerabilities.
- Document remediation results.

Milestone M6:
Secured application and verified remediation.

## Progress Management

No milestone is considered complete until
its acceptance criteria have been verified.

Each completed milestone must have:
- Implemented functionality.
- Verification and test evidence.
- Updated documentation.
- Appropriate Git commits.
