# Spring Boot Beginner Learning Guide (for this project)

## 1) What is `@RestController`?
- Used on controller class.
- It handles HTTP requests like GET/POST/PUT/DELETE.
- Returns data directly as JSON.

In this project: see [TaskController](src/main/java/com/priorityscheduler/controller/TaskController.java).

## 2) What is `@Service`?
- Used on service class.
- Keeps business logic separate from API layer.
- Controller calls service; service decides what to do.

In this project: see [TaskServiceImpl](src/main/java/com/priorityscheduler/service/TaskServiceImpl.java).

## 3) What is `@Repository`?
- Used for data access layer.
- With Spring Data MongoDB, extending `MongoRepository` gives CRUD methods automatically.

In this project: see [TaskRepository](src/main/java/com/priorityscheduler/repository/TaskRepository.java).

## 4) How Dependency Injection works here
- Spring creates objects (beans) automatically.
- Constructor injection is used:
  - `TaskController(TaskService taskService)`
  - `TaskServiceImpl(TaskRepository taskRepository)`
- You do not use `new` manually.

## 5) Data flow in this app
1. React sends request to endpoint (example: `POST /api/tasks`).
2. `TaskController` receives request.
3. `TaskServiceImpl` applies business logic (default values, sorting).
4. `TaskRepository` saves/fetches data from MongoDB.
5. Response travels back to React and UI updates.

## 6) Why layered architecture is useful
- Easier to maintain.
- Easier to test.
- Cleaner code organization.
- Common pattern in real companies.
