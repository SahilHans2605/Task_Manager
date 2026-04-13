package com.priorityscheduler.service;

import com.priorityscheduler.model.Priority;
import com.priorityscheduler.model.Task;
import com.priorityscheduler.repository.TaskRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * @Service marks this as business logic layer.
 *
 * Dependency Injection (DI):
 * Spring creates TaskRepository object and injects it via constructor.
 */
@Service
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Override
    public Task createTask(Task task, String userEmail) {
        // Default values set while creating task
        task.setId(null);
        task.setUserEmail(userEmail);
        task.setCompleted(false);
        task.setCreatedAt(LocalDateTime.now());
        task.setUpdatedAt(LocalDateTime.now());

        return taskRepository.save(task);
    }

    @Override
    public List<Task> getTasks(String filter, String search, String userEmail) {
        List<Task> tasks = new ArrayList<>();

        // Step 1: fetch tasks owned by the user
        List<Task> ownedTasks;
        if (search != null && !search.isBlank()) {
            ownedTasks = taskRepository.findByUserEmailAndTitleContainingIgnoreCase(userEmail, search);
        } else if ("completed".equalsIgnoreCase(filter)) {
            ownedTasks = taskRepository.findByUserEmailAndCompleted(userEmail, true);
        } else if ("pending".equalsIgnoreCase(filter)) {
            ownedTasks = taskRepository.findByUserEmailAndCompleted(userEmail, false);
        } else {
            ownedTasks = taskRepository.findByUserEmail(userEmail);
        }
        tasks.addAll(ownedTasks);

        // Step 2: fetch collaborative tasks (shared with the user)
        List<Task> collaborativeTasks;
        if (search != null && !search.isBlank()) {
            collaborativeTasks = taskRepository.findByCollaboratorEmailAndTitleContainingIgnoreCase(userEmail, search);
        } else if ("completed".equalsIgnoreCase(filter)) {
            collaborativeTasks = taskRepository.findByCollaboratorEmailAndCompleted(userEmail, true);
        } else if ("pending".equalsIgnoreCase(filter)) {
            collaborativeTasks = taskRepository.findByCollaboratorEmailAndCompleted(userEmail, false);
        } else {
            collaborativeTasks = taskRepository.findByCollaboratorEmail(userEmail);
        }
        tasks.addAll(collaborativeTasks);

        // Step 3: apply custom sorting logic in backend
        List<Task> sorted = new ArrayList<>(tasks);
        sorted.sort(taskComparator());

        return sorted;
    }

    @Override
    public Task updateTask(String id, Task updatedTask, String userEmail) {
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));

        validateTaskOwnership(existingTask, userEmail);

        // Update mutable fields
        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        existingTask.setPriority(updatedTask.getPriority());
        existingTask.setDeadline(updatedTask.getDeadline());

        // Keep completion status unless explicitly changed using completion endpoint
        existingTask.setUpdatedAt(LocalDateTime.now());

        return taskRepository.save(existingTask);
    }

    @Override
    public Task updateTaskCompletion(String id, boolean completed, String userEmail) {
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));

        validateTaskOwnership(existingTask, userEmail);

        existingTask.setCompleted(completed);
        existingTask.setUpdatedAt(LocalDateTime.now());

        return taskRepository.save(existingTask);
    }

    @Override
    public void deleteTask(String id, String userEmail) {
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));

        validateTaskOwnership(existingTask, userEmail);
        taskRepository.deleteById(id);
    }

    private void validateTaskOwnership(Task task, String userEmail) {
        boolean isOwner = task.getUserEmail() != null && task.getUserEmail().equalsIgnoreCase(userEmail);
        boolean isCollaborator = task.getCollaboratorEmail() != null && task.getCollaboratorEmail().equalsIgnoreCase(userEmail);
        
        if (!isOwner && !isCollaborator) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot access another user's task");
        }
    }

    /**
     * Comparator defines order:
     * 1) Pending first, completed later
     * 2) Priority order: HIGH -> MEDIUM -> LOW
     * 3) Earlier deadline first (null deadlines at end)
     * 4) If deadline missing/same, use createdAt as fallback
     */
    private Comparator<Task> taskComparator() {
        return Comparator
                .comparing(Task::isCompleted)
                .thenComparing(task -> priorityRank(task.getPriority()))
                .thenComparing(Task::getDeadline, Comparator.nullsLast(LocalDateTime::compareTo))
                .thenComparing(Task::getCreatedAt, Comparator.nullsLast(LocalDateTime::compareTo));
    }

    /**
     * Converts enum priority to numeric rank for sorting.
     * Smaller number means higher importance.
     */
    private int priorityRank(Priority priority) {
        if (priority == Priority.HIGH) {
            return 1;
        }
        if (priority == Priority.MEDIUM) {
            return 2;
        }
        return 3;
    }
}
