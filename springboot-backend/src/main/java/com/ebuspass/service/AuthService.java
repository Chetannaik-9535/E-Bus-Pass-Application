package com.ebuspass.service;

import com.ebuspass.dto.AuthResponse;
import com.ebuspass.dto.LoginRequest;
import com.ebuspass.dto.RegisterRequest;
import com.ebuspass.dto.UserSummaryResponse;
import com.ebuspass.entity.User;
import com.ebuspass.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Service Layer for User Authentication & Login Tracking.
 * Updates lastLoginAt and increments loginCount in MySQL on every sign-in.
 */
@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Authenticates a user, updates lastLoginAt & loginCount in MySQL,
     * and returns the updated profile + session token.
     */
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail().trim().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));

        String incomingHash = hashPassword(request.getPassword());
        if (!user.getPasswordHash().equals(incomingHash)) {
            throw new IllegalArgumentException("Invalid email or password.");
        }

        // Persist updated login tracking columns in MySQL
        int currentCount = user.getLoginCount() == null ? 0 : user.getLoginCount();
        user.setLoginCount(currentCount + 1);
        user.setLastLoginAt(LocalDateTime.now());
        User updatedUser = userRepository.save(user);

        String token = "debp-session-" + UUID.randomUUID();
        return toAuthResponse(updatedUser, token);
    }

    /**
     * Registers a new commuter account, sets loginCount = 1, and saves to MySQL.
     */
    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalArgumentException("An account with this email already exists.");
        }

        User user = new User();
        user.setFullName(request.getFullName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(hashPassword(request.getPassword()));
        user.setPhone(request.getPhone().trim());
        user.setProfilePhotoUrl(
                request.getProfilePhotoUrl() != null && !request.getProfilePhotoUrl().isBlank()
                        ? request.getProfilePhotoUrl().trim()
                        : "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"
        );
        user.setRole("COMMUTER");
        user.setLoginCount(1);
        user.setLastLoginAt(LocalDateTime.now());

        User savedUser = userRepository.save(user);
        String token = "debp-session-" + UUID.randomUUID();
        return toAuthResponse(savedUser, token);
    }

    /**
     * Returns all registered/logged-in users sorted by most recent login (for /api/admin/users).
     */
    public List<UserSummaryResponse> getAllUserSummaries() {
        return userRepository.findAllByOrderByLastLoginAtDesc().stream().map(user -> {
            UserSummaryResponse dto = new UserSummaryResponse();
            dto.setId(user.getId());
            dto.setFullName(user.getFullName());
            dto.setEmail(user.getEmail());
            dto.setPhone(user.getPhone());
            dto.setProfilePhotoUrl(user.getProfilePhotoUrl());
            dto.setRole(user.getRole());
            dto.setLoginCount(user.getLoginCount());
            dto.setLastLoginAt(user.getLastLoginAt());
            dto.setCreatedAt(user.getCreatedAt());
            return dto;
        }).toList();
    }

    private AuthResponse toAuthResponse(User user, String token) {
        return new AuthResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getProfilePhotoUrl(),
                user.getRole(),
                user.getLoginCount(),
                user.getLastLoginAt(),
                token
        );
    }

    private String hashPassword(String rawPassword) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encodedHash = digest.digest(rawPassword.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : encodedHash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 hashing algorithm unavailable", e);
        }
    }
}
