package com.ebuspass.controller;

import com.ebuspass.entity.PassCategory;
import com.ebuspass.service.PassCategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Bus Pass Categories (/api/categories).
 */
@RestController
@RequestMapping("/api/categories")
public class PassCategoryController {

    private final PassCategoryService passCategoryService;

    public PassCategoryController(PassCategoryService passCategoryService) {
        this.passCategoryService = passCategoryService;
    }

    /**
     * GET /api/categories
     * Returns all active pass plans (Student, General Commuter, Senior Citizen, Express AC).
     */
    @GetMapping
    public ResponseEntity<List<PassCategory>> getAllCategories() {
        return ResponseEntity.ok(passCategoryService.getAllActiveCategories());
    }

    /**
     * GET /api/categories/{id}
     * Returns a single pass category by its numeric ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<PassCategory> getCategoryById(@PathVariable Long id) {
        return ResponseEntity.ok(passCategoryService.getCategoryById(id));
    }
}
