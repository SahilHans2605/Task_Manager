package com.priorityscheduler.service;

import com.priorityscheduler.dto.AuthResponse;
import com.priorityscheduler.dto.LoginRequest;
import com.priorityscheduler.dto.SignupRequest;

public interface AuthService {
    AuthResponse signup(SignupRequest request);

    AuthResponse login(LoginRequest request);
}
