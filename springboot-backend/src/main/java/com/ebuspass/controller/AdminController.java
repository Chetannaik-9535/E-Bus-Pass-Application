package com.ebuspass.controller;

import com.ebuspass.dto.ApplicationResponse;
import com.ebuspass.dto.UserSummaryResponse;
import com.ebuspass.service.AuthService;
import com.ebuspass.service.BusPassApplicationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST Controller for Inspecting Stored Users and Issued Bus Passes (/api/admin/*).
 * Makes it simple to view all logged-in user records and bus_passes rows directly in JSON or React.
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AuthService authService;
    private final BusPassApplicationService applicationService;

    public AdminController(AuthService authService, BusPassApplicationService applicationService) {
        this.authService = authService;
        this.applicationService = applicationService;
    }

    /**
     * GET /api/admin/users
     * Returns all registered & logged-in users with lastLoginAt and loginCount.
     */
    @GetMapping("/users")
    public ResponseEntity<List<UserSummaryResponse>> getAllUsers() {
        return ResponseEntity.ok(authService.getAllUserSummaries());
    }

    /**
     * GET /api/admin/passes
     * Returns all issued bus passes and simulated payment records from bus_passes.
     */
    @GetMapping("/passes")
    public ResponseEntity<List<ApplicationResponse>> getAllPasses() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }
}
