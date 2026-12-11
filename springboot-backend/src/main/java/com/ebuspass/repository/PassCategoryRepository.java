package com.ebuspass.repository;

import com.ebuspass.entity.PassCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for the 'pass_categories' table.
 */
@Repository
public interface PassCategoryRepository extends JpaRepository<PassCategory, Long> {

    // Fetches only active pass categories ordered by ID ascending
    List<PassCategory> findByIsActiveTrueOrderByIdAsc();
}
