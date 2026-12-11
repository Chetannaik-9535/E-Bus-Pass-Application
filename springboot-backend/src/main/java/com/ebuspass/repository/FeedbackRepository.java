package com.ebuspass.repository;

import com.ebuspass.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for the 'feedback' table.
 */
@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    // Returns all reviews ordered with the most recent feedback at the top
    List<Feedback> findAllByOrderByCreatedAtDesc();
}
