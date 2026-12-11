package com.ebuspass.controller;

import com.ebuspass.dto.FeedbackRequest;
import com.ebuspass.entity.Feedback;
import com.ebuspass.service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Commuter Feedback & Reviews (/api/feedback).
 */
@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    /**
     * GET /api/feedback
     * Returns all commuter reviews ordered newest first.
     */
    @GetMapping
    public ResponseEntity<List<Feedback>> getAllFeedback() {
        return ResponseEntity.ok(feedbackService.getAllFeedback());
    }

    /**
     * POST /api/feedback
     * Saves a new star rating and written review into MySQL.
     */
    @PostMapping
    public ResponseEntity<Feedback> submitFeedback(@Valid @RequestBody FeedbackRequest request) {
        Feedback saved = feedbackService.createFeedback(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
