package com.ebuspass.controller;

import com.ebuspass.dto.ApplicationPaymentRequest;
import com.ebuspass.dto.ApplicationResponse;
import com.ebuspass.service.BusPassApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Bus Pass Applications and Checkout Payments (/api/applications).
 */
@RestController
@RequestMapping("/api/applications")
public class BusPassApplicationController {

    private final BusPassApplicationService applicationService;

    public BusPassApplicationController(BusPassApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    /**
     * POST /api/applications/apply-and-pay
     * Processes the application form and payment together, then returns the active E-Pass.
     */
    @PostMapping("/apply-and-pay")
    public ResponseEntity<ApplicationResponse> applyAndPay(
            @Valid @RequestBody ApplicationPaymentRequest request) {
        ApplicationResponse response = applicationService.submitApplicationAndPay(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * GET /api/applications?email=...
     * Lists all bus passes issued to a given commuter email address.
     */
    @GetMapping
    public ResponseEntity<List<ApplicationResponse>> getByEmail(@RequestParam String email) {
        return ResponseEntity.ok(applicationService.getApplicationsByEmail(email));
    }
}
