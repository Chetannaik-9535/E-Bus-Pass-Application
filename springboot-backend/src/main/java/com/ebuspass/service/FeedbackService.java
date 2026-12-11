package com.ebuspass.service;

import com.ebuspass.dto.FeedbackRequest;
import com.ebuspass.entity.Feedback;
import com.ebuspass.repository.FeedbackRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service Layer for Commuter Feedback & Star Ratings.
 */
@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAllByOrderByCreatedAtDesc();
    }

    public Feedback createFeedback(FeedbackRequest request) {
        Feedback feedback = new Feedback();
        feedback.setUserId(request.getUserId());
        feedback.setReviewerName(request.getReviewerName().trim());
        feedback.setReviewerRole(
                request.getReviewerRole() != null && !request.getReviewerRole().isBlank()
                        ? request.getReviewerRole().trim()
                        : "Daily Commuter"
        );
        feedback.setPassType(request.getPassType().trim());
        feedback.setRating(request.getRating());
        feedback.setComment(request.getComment().trim());
        return feedbackRepository.save(feedback);
    }
}
