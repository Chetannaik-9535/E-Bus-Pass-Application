-- ============================================================================
-- Digital E-Bus Pass (Bengaluru Public Bus Transit) - Sample Seed Data
-- ============================================================================

USE ebuspass_db;

-- 1. Seed Demo Bengaluru Users (Demo password for 'aarav.sharma@gmail.com' is 'demo1234')
INSERT IGNORE INTO users (id, full_name, email, password_hash, phone, profile_photo_url, role, login_count, last_login_at)
VALUES
(1, 'Aarav Sharma', 'aarav.sharma@gmail.com', '0ead2060b65992dca4769af601a1b3a35ef38cfad2c2c465bb160ea764157c5d', '+91 98450 23489', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80', 'COMMUTER', 3, CURRENT_TIMESTAMP),
(2, 'Divya Murthy', 'divya.murthy@nammabuspass.in', '0ead2060b65992dca4769af601a1b3a35ef38cfad2c2c465bb160ea764157c5d', '+91 99001 48211', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80', 'COMMUTER', 1, CURRENT_TIMESTAMP);

-- 2. Seed Bengaluru BMTC Bus Pass Categories (INR Pricing)
INSERT IGNORE INTO pass_categories (id, slug, name, tagline, description, eligibility, monthly_price, quarterly_price, annual_price, badge_text, image_url, is_active)
VALUES
(1, 'student-pass', 'Student Smart Pass', '50% subsidized unlimited BMTC ordinary & campus feeder rides', 'Unlimited travel across Bengaluru Ordinary, Sarige, and Campus shuttle routes serving RV College of Engineering, BMSCE, PES University, Christ University, Bangalore University, and St. Joseph''s University.', 'Valid School, College, or University ID + Aadhaar Card', 350.00, 950.00, 3400.00, '50% Student Subsidy', 'https://commons.wikimedia.org/wiki/Special:FilePath/BMTC_Bus_%27Fame%27_(Tata_Motors).jpg?width=1200', TRUE),
(2, 'general-commuter', 'General Commuter Pass', 'All-access daily travel across Bengaluru city & suburban buses', 'Unlimited rides across Kempegowda Bus Station (Majestic), Shivajinagar, Banashankari TTMC, Yeshwanthpur TTMC, Whitefield TTMC, and Electronic City Depot routes including 500D, 335E, and 201R.', 'Any commuter aged 18–59 with valid Government Photo ID (Aadhaar / Voter ID / Driving License)', 1050.00, 2850.00, 10500.00, 'Most Popular', 'https://commons.wikimedia.org/wiki/Special:FilePath/Electric_Buses_in_Bangalore_by_BmTc_(13938721505).jpg?width=1200', TRUE),
(3, 'senior-citizen', 'Senior Citizen Pass', 'Priority seating & 60% concession on Bengaluru city buses', 'Comfortable senior mobility across Jayanagar, Basavanagudi, Rajajinagar, Indiranagar, and all TTMCs with priority boarding and zero Shanthinagar depot queues.', 'Citizens aged 60+ with Aadhaar Card or Senior Citizen ID', 420.00, 1150.00, 4200.00, '60% Senior Concession', 'https://commons.wikimedia.org/wiki/Special:FilePath/BMTC_Volvo.jpg?width=1400', TRUE),
(4, 'express-ac', 'Express AC Corridor Pass', 'Vajra AC Volvo & KIAL Vayu Vajra Airport bus access', 'Unlimited climate-controlled travel to Manyata Tech Park, Electronic City Phase 1 & 2, Whitefield ITPL, Outer Ring Road (Bellandur–Marathahalli), Bagmane Tech Park, and Kempegowda International Airport (KIA-7A).', 'All commuters with valid Government Photo ID (valid on AC Volvo/Electric Express & Airport Shuttle buses)', 2100.00, 5700.00, 21000.00, 'Executive AC Bus', 'https://commons.wikimedia.org/wiki/Special:FilePath/BMTC_Volvo_4530.jpg?width=1200', TRUE);

-- 3. Seed Sample Bengaluru Bus Pass & Payment Record (INR)
INSERT IGNORE INTO bus_passes (id, pass_number, user_id, category_id, applicant_name, applicant_email, applicant_phone, date_of_birth, address, institution_or_company, route_zone, plan_duration, id_proof_type, id_proof_number, photo_file_name, document_file_name, valid_from, valid_until, total_fare, status, transaction_ref, payment_method, payment_status)
VALUES
(1, 'KA-BLR-2026-104820', 1, 2, 'Aarav Sharma', 'aarav.sharma@gmail.com', '+91 98450 23489', '1997-08-14', '42 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038', 'Bagmane Tech Park (CV Raman Nagar)', 'Outer Ring Road (Bellandur – Marathahalli) • Route 500D', 'QUARTERLY', 'Aadhaar Card', 'XXXX-XXXX-8921', 'aarav_photo.jpg', 'aarav_aadhaar.pdf', '2026-12-01', '2027-02-28', 2850.00, 'ACTIVE', 'TXN-FREE-904821', 'UPI', 'PAID - DEMO/FREE');

INSERT IGNORE INTO payments (id, application_id, transaction_ref, payment_method, amount, currency, payment_status)
VALUES
(1, 1, 'TXN-FREE-904821', 'UPI', 2850.00, 'INR', 'PAID - DEMO/FREE');

-- 4. Seed Authentic Bengaluru Commuter Reviews
INSERT IGNORE INTO feedback (id, user_id, reviewer_name, reviewer_role, pass_type, rating, comment)
VALUES
(1, 1, 'Karthik Gowda', 'Software Engineer, Indiranagar • Route 500D', 'Express AC Corridor Pass', 5, 'I take the 500D AC Volvo every morning from Indiranagar to Outer Ring Road (Bellandur – Marathahalli) and Bagmane Tech Park. Showing my QR pass on the phone saves so much time during peak traffic.'),
(2, 2, 'Ananya Kulkarni', 'CS Student, RV College of Engineering • Jayanagar', 'Student Smart Pass', 5, 'Renewing my ₹350 Student Smart Pass online with my RVCE ID and Aadhaar took two minutes. Boarding Mysore Road buses from Jayanagar and Banashankari TTMC is completely hassle-free now.'),
(3, NULL, 'Raghavendra Rao', 'Retired Teacher, Rajajinagar • Route 201R', 'Senior Citizen Pass', 4, 'Very clear interface and large QR ticket. I travel between Rajajinagar, Koramangala, and Shivajinagar on 201R and electric buses without standing in Shanthinagar queues.'),
(4, NULL, 'Sneha Hegde', 'Product Analyst, BTM Layout • Route 335E & KIA-7A', 'General Commuter Pass', 5, 'Commuting from BTM Layout to Whitefield ITPL via 335E and catching KIA-7A from Hebbal to Kempegowda International Airport is seamless with one digital pass.');

-- 5. Seed Sample Contact Inquiry
INSERT IGNORE INTO contact_messages (id, ticket_number, full_name, email, topic, subject, message, status)
VALUES
(1, 'SUP-2026-1001', 'Prashanth Shetty', 'prashanth.shetty@nammabuspass.in', 'Route Coverage', 'KIA-7A Vayu Vajra Coverage from Hebbal & Electronic City', 'Namaskara team, does the Express AC Corridor Pass cover both KIA-7A to Kempegowda International Airport and 335E to Whitefield ITPL?', 'RESOLVED');
