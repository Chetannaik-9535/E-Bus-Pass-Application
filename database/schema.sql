-- ============================================================================
-- Digital E-Bus Pass (Bengaluru) - MySQL Database Schema
-- ============================================================================

CREATE DATABASE IF NOT EXISTS ebuspass_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ebuspass_db;

-- ----------------------------------------------------------------------------
-- 1. USERS TABLE
-- Tracks registered & logged-in commuters including loginCount & lastLoginAt.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(25) NOT NULL,
    profile_photo_url VARCHAR(500) DEFAULT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'COMMUTER',
    login_count INT NOT NULL DEFAULT 0,                 -- Total number of successful logins
    last_login_at TIMESTAMP NULL DEFAULT NULL,          -- Most recent login timestamp
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 2. PASS_CATEGORIES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS pass_categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(60) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    tagline VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    eligibility VARCHAR(255) NOT NULL,
    monthly_price DECIMAL(10, 2) NOT NULL,
    quarterly_price DECIMAL(10, 2) NOT NULL,
    annual_price DECIMAL(10, 2) NOT NULL,
    badge_text VARCHAR(50) DEFAULT NULL,
    image_url VARCHAR(500) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 3. BUS_PASSES TABLE
-- Stores every issued bus pass application and simulated payment metadata,
-- linked to users(id) and pass_categories(id).
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bus_passes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    pass_number VARCHAR(40) NOT NULL UNIQUE,            -- e.g., KA-BLR-2026-849210
    user_id BIGINT DEFAULT NULL,                        -- Linked commuter user ID
    category_id BIGINT NOT NULL,                        -- Linked pass category ID
    applicant_name VARCHAR(120) NOT NULL,
    applicant_email VARCHAR(160) NOT NULL,
    applicant_phone VARCHAR(25) NOT NULL,
    date_of_birth DATE NOT NULL,
    address VARCHAR(300) NOT NULL,
    institution_or_company VARCHAR(160) DEFAULT NULL,   -- Bengaluru College or Tech Park
    route_zone VARCHAR(160) NOT NULL,
    plan_duration VARCHAR(20) NOT NULL,
    id_proof_type VARCHAR(60) NOT NULL,
    id_proof_number VARCHAR(80) NOT NULL,
    photo_file_name VARCHAR(255) DEFAULT NULL,
    document_file_name VARCHAR(255) DEFAULT NULL,
    valid_from DATE NOT NULL,
    valid_until DATE NOT NULL,
    total_fare DECIMAL(10, 2) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    transaction_ref VARCHAR(60) DEFAULT NULL,           -- e.g., TXN-FREE-XXXXXX
    payment_method VARCHAR(40) DEFAULT NULL,            -- UPI / CREDIT_CARD / NET_BANKING
    payment_status VARCHAR(40) NOT NULL DEFAULT 'PAID - DEMO/FREE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_app_user FOREIGN KEY (user_id)
        REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_app_category FOREIGN KEY (category_id)
        REFERENCES pass_categories(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 4. PAYMENTS TABLE
-- Stores payment ledger records linked to bus_passes(id).
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    application_id BIGINT NOT NULL,
    transaction_ref VARCHAR(60) NOT NULL UNIQUE,
    payment_method VARCHAR(40) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(10) NOT NULL DEFAULT 'INR',
    payment_status VARCHAR(40) NOT NULL DEFAULT 'PAID - DEMO/FREE',
    paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_payment_application FOREIGN KEY (application_id)
        REFERENCES bus_passes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 5. FEEDBACK TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS feedback (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT DEFAULT NULL,
    reviewer_name VARCHAR(120) NOT NULL,
    reviewer_role VARCHAR(80) DEFAULT 'Daily Commuter',
    pass_type VARCHAR(80) NOT NULL,
    rating INT NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_feedback_rating CHECK (rating >= 1 AND rating <= 5),
    CONSTRAINT fk_feedback_user FOREIGN KEY (user_id)
        REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 6. CONTACT_MESSAGES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    ticket_number VARCHAR(40) NOT NULL UNIQUE,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    topic VARCHAR(80) NOT NULL,
    subject VARCHAR(180) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'OPEN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
