package com.priorityscheduler;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point of the Spring Boot application.
 *
 * @SpringBootApplication is a combination of:
 * 1) @Configuration  -> marks this as a configuration class
 * 2) @EnableAutoConfiguration -> Spring Boot auto-configures beans
 * 3) @ComponentScan -> scans packages for @Controller, @Service, @Repository, etc.
 */
@SpringBootApplication
public class PriorityTaskSchedulerApplication {

    public static void main(String[] args) {
        SpringApplication.run(PriorityTaskSchedulerApplication.class, args);
    }
}
