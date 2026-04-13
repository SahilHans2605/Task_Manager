# Priority Task Scheduler (React + Spring Boot + MongoDB)

A beginner-friendly full-stack project to learn **Spring Boot step-by-step** while building a portfolio-ready task manager.

## Tech Stack
- Frontend: React + Vite
- Backend: Spring Boot (Java 17+) + Spring Data MongoDB
- Database: MongoDB

## Project Structure

- [backend](backend)
  - [src/main/java/com/priorityscheduler](backend/src/main/java/com/priorityscheduler)
    - [controller](backend/src/main/java/com/priorityscheduler/controller)
    - [service](backend/src/main/java/com/priorityscheduler/service)
    - [repository](backend/src/main/java/com/priorityscheduler/repository)
    - [model](backend/src/main/java/com/priorityscheduler/model)
  - [src/main/resources/application.properties](backend/src/main/resources/application.properties)
  - [pom.xml](backend/pom.xml)
- [frontend](frontend)
  - [src/components](frontend/src/components)
  - [src/api/taskApi.js](frontend/src/api/taskApi.js)
  - [src/App.jsx](frontend/src/App.jsx)

## API Endpoints
Auth Base URL: `http://localhost:8080/api/auth`

- `POST /api/auth/signup` → Register user and get JWT token
- `POST /api/auth/login` → Login user and get JWT token

Tasks Base URL: `http://localhost:8080/api/tasks`

> All task endpoints require header: `Authorization: Bearer <token>`

- `POST /api/tasks` → Create task
- `GET /api/tasks?filter=all|pending|completed&search=keyword` → Get tasks with backend sorting
- `PUT /api/tasks/{id}` → Update task
- `PATCH /api/tasks/{id}/complete?completed=true|false` → Mark complete/incomplete
- `DELETE /api/tasks/{id}` → Delete task

## Task Sorting Rules (implemented in backend)
1. Pending tasks first, completed tasks later.
2. Priority order inside each group: `HIGH -> MEDIUM -> LOW`.
3. Within same priority:
   - earliest `deadline` first (if present)
   - if no deadline, fallback to `createdAt`

## How data flows
1. React signs up/logs in and receives JWT token.
2. React stores token and sends it in `Authorization` header.
3. Spring Security validates JWT and identifies current user.
4. Controller calls service layer.
5. Service applies business logic (validation + sorting).
6. Repository talks to MongoDB.
7. Data returns back: MongoDB → Repository → Service → Controller → React UI.

## Run Backend
1. Install Java 17+ and MongoDB.
2. Create database in MongoDB (or let it auto-create): `priority_scheduler_db`
3. Update [application.properties](backend/src/main/resources/application.properties) if needed.
4. Run:
   - `cd backend`
   - `mvn spring-boot:run`

Backend runs at `http://localhost:8080`.

## Run Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

Frontend runs at `http://localhost:5173`.

## Spring Boot Beginner Concepts Used
- `@RestController`: exposes REST API endpoints.
- `@Service`: business logic layer.
- `@Repository`: data access layer.
- Dependency Injection: Spring automatically provides required objects through constructors.
- Spring Security + JWT: secures APIs using signed token instead of sessions.

All Spring Boot classes contain inline comments so you can learn while reading code.

## How to check stored data in MongoDB Compass
1. Open MongoDB Compass.
2. Click **New Connection**.
3. Use connection string: `mongodb://localhost:27017`.
4. Click **Connect**.
5. Open database: `priority_scheduler_db`.
6. Open collections:
  - `users` (signup data, password is hashed)
  - `tasks` (task data)
7. Use **Filter** examples:
  - All tasks of one user: `{ "userEmail": "your-email@example.com" }`
  - Completed tasks: `{ "completed": true }`
  - High priority pending: `{ "priority": "HIGH", "completed": false }`

## Future Scope
- Pagination
- Reminders/notifications
- Multi-user task boards
