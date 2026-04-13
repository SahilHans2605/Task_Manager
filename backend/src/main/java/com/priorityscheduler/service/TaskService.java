package com.priorityscheduler.service;

import com.priorityscheduler.model.Task;

import java.util.List;

/**
 * Service interface defines business operations.
 *
 * Why interface?
 * - Better structure and testability
 * - Controller depends on abstraction, not implementation
 */
public interface TaskService {

    Task createTask(Task task, String userEmail);

    List<Task> getTasks(String filter, String search, String userEmail);

    Task updateTask(String id, Task updatedTask, String userEmail);

    Task updateTaskCompletion(String id, boolean completed, String userEmail);

    void deleteTask(String id, String userEmail);
}
