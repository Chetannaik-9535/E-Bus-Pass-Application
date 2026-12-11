package com.ebuspass.dto;

import java.time.LocalDateTime;

/**
 * DTO sent back to React after a successful login or registration.
 * Notice we NEVER include passwordHash in the response!
 */
public class AuthResponse {

    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String profilePhotoUrl;
    private String role;
    private Integer loginCount;
    private LocalDateTime lastLoginAt;
    private String token;

    public AuthResponse() {}

    public AuthResponse(Long id, String fullName, String email, String phone,
                        String profilePhotoUrl, String role,
                        Integer loginCount, LocalDateTime lastLoginAt, String token) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
        this.profilePhotoUrl = profilePhotoUrl;
        this.role = role;
        this.loginCount = loginCount;
        this.lastLoginAt = lastLoginAt;
        this.token = token;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getProfilePhotoUrl() { return profilePhotoUrl; }
    public void setProfilePhotoUrl(String profilePhotoUrl) { this.profilePhotoUrl = profilePhotoUrl; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public Integer getLoginCount() { return loginCount; }
    public void setLoginCount(Integer loginCount) { this.loginCount = loginCount; }

    public LocalDateTime getLastLoginAt() { return lastLoginAt; }
    public void setLastLoginAt(LocalDateTime lastLoginAt) { this.lastLoginAt = lastLoginAt; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
}
