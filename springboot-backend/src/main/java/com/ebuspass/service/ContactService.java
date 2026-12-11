package com.ebuspass.service;

import com.ebuspass.dto.ContactRequest;
import com.ebuspass.entity.ContactMessage;
import com.ebuspass.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.UUID;

/**
 * Service Layer for Contact Us support messages.
 */
@Service
public class ContactService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactService(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    public ContactMessage submitInquiry(ContactRequest request) {
        ContactMessage message = new ContactMessage();
        String randomCode = UUID.randomUUID().toString().substring(0, 5).toUpperCase();
        message.setTicketNumber("SUP-" + LocalDate.now().getYear() + "-" + randomCode);
        message.setFullName(request.getFullName().trim());
        message.setEmail(request.getEmail().trim().toLowerCase());
        message.setTopic(request.getTopic().trim());
        message.setSubject(request.getSubject().trim());
        message.setMessage(request.getMessage().trim());
        message.setStatus("OPEN");
        return contactMessageRepository.save(message);
    }
}
