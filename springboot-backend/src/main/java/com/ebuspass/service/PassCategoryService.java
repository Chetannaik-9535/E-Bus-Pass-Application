package com.ebuspass.service;

import com.ebuspass.entity.PassCategory;
import com.ebuspass.exception.ResourceNotFoundException;
import com.ebuspass.repository.PassCategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service Layer for reading Bus Pass Categories from MySQL.
 */
@Service
public class PassCategoryService {

    private final PassCategoryRepository passCategoryRepository;

    public PassCategoryService(PassCategoryRepository passCategoryRepository) {
        this.passCategoryRepository = passCategoryRepository;
    }

    public List<PassCategory> getAllActiveCategories() {
        return passCategoryRepository.findByIsActiveTrueOrderByIdAsc();
    }

    public PassCategory getCategoryById(Long id) {
        return passCategoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pass category not found with ID: " + id));
    }
}
