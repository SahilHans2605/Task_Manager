package com.priorityscheduler.controller;

import com.priorityscheduler.model.Task;
import com.priorityscheduler.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * @RestController means:
 * - This class handles HTTP requests
 * - Return values are automatically converted to JSON
 *
 * @RequestMapping sets base URL for all endpoints in this controller.
 */
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    // Constructor Injection (recommended DI pattern)
    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    /**
     * Create a new task.
     */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Task createTask(@Valid @RequestBody Task task, Authentication authentication) {
        return taskService.createTask(task, authentication.getName());
    }

    /**
     * Get all tasks with optional filter and search.
     * Example: /api/tasks?filter=pending&search=exam
     */
    @GetMapping
    public List<Task> getTasks(
            @RequestParam(defaultValue = "all") String filter,
            @RequestParam(required = false) String search,
            Authentication authentication
    ) {
        return taskService.getTasks(filter, search, authentication.getName());
    }

    /**
     * Update full task details.
     */
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable String id, @Valid @RequestBody Task task, Authentication authentication) {
        return taskService.updateTask(id, task, authentication.getName());
    }

    /**
     * Update only completion status.
     */
    @PatchMapping("/{id}/complete")
    public Task updateTaskCompletion(@PathVariable String id, @RequestParam boolean completed, Authentication authentication) {
        return taskService.updateTaskCompletion(id, completed, authentication.getName());
    }

    /**
     * Delete a task.
     */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTask(@PathVariable String id, Authentication authentication) {
        taskService.deleteTask(id, authentication.getName());
    }
}
