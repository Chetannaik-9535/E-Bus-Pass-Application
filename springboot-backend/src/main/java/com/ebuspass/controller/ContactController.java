package com.ebuspass.controller;

import com.ebuspass.dto.ContactRequest;
import com.ebuspass.entity.ContactMessage;
import com.ebuspass.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for Contact Us Support Inquiries (/api/contact).
 */
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    /**
     * POST /api/contact
     * Saves a support message to MySQL and returns the generated ticket number.
     */
    @PostMapping
    public ResponseEntity<ContactMessage> submitContact(@Valid @RequestBody ContactRequest request) {
        ContactMessage saved = contactService.submitInquiry(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
