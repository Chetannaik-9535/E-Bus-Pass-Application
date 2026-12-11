package com.ebuspass.service;

import com.ebuspass.dto.ApplicationPaymentRequest;
import com.ebuspass.dto.ApplicationResponse;
import com.ebuspass.entity.BusPassApplication;
import com.ebuspass.entity.PassCategory;
import com.ebuspass.entity.Payment;
import com.ebuspass.entity.User;
import com.ebuspass.exception.ResourceNotFoundException;
import com.ebuspass.repository.BusPassApplicationRepository;
import com.ebuspass.repository.PassCategoryRepository;
import com.ebuspass.repository.PaymentRepository;
import com.ebuspass.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

/**
 * Service Layer for processing Bus Pass Applications and Simulated Free Payments.
 * Saves records into 'bus_passes' and 'payments' tables in MySQL.
 */
@Service
public class BusPassApplicationService {

    private final BusPassApplicationRepository applicationRepository;
    private final PassCategoryRepository categoryRepository;
    private final PaymentRepository paymentRepository;
    private final UserRepository userRepository;

    public BusPassApplicationService(
            BusPassApplicationRepository applicationRepository,
            PassCategoryRepository categoryRepository,
            PaymentRepository paymentRepository,
            UserRepository userRepository) {
        this.applicationRepository = applicationRepository;
        this.categoryRepository = categoryRepository;
        this.paymentRepository = paymentRepository;
        this.userRepository = userRepository;
    }

    /**
     * Creates a bus pass record AND simulated free payment inside one atomic transaction.
     */
    @Transactional
    public ApplicationResponse submitApplicationAndPay(ApplicationPaymentRequest request) {
        PassCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Pass category not found with ID: " + request.getCategoryId()));

        String normalizedEmail = request.getApplicantEmail().trim().toLowerCase();

        // Link to logged-in user ID, or match existing account by email
        User user = null;
        if (request.getUserId() != null) {
            user = userRepository.findById(request.getUserId()).orElse(null);
        }
        if (user == null) {
            user = userRepository.findByEmail(normalizedEmail).orElse(null);
        }

        String duration = request.getPlanDuration().trim().toUpperCase();
        LocalDate validFrom = LocalDate.now();
        LocalDate validUntil;
        BigDecimal fare;

        switch (duration) {
            case "MONTHLY" -> {
                fare = category.getMonthlyPrice();
                validUntil = validFrom.plusMonths(1).minusDays(1);
            }
            case "QUARTERLY" -> {
                fare = category.getQuarterlyPrice();
                validUntil = validFrom.plusMonths(3).minusDays(1);
            }
            case "ANNUAL" -> {
                fare = category.getAnnualPrice();
                validUntil = validFrom.plusYears(1).minusDays(1);
            }
            default -> throw new IllegalArgumentException(
                    "Invalid planDuration. Must be MONTHLY, QUARTERLY, or ANNUAL.");
        }

        String passNumber = generatePassNumber();
        String transactionRef = generateTransactionRef();
        String method = request.getPaymentMethod().trim().toUpperCase();
        String simulatedStatus = "PAID - DEMO/FREE";

        // 1. Build and save BusPassApplication into 'bus_passes'
        BusPassApplication application = new BusPassApplication();
        application.setPassNumber(passNumber);
        application.setUser(user);
        application.setCategory(category);
        application.setApplicantName(request.getApplicantName().trim());
        application.setApplicantEmail(normalizedEmail);
        application.setApplicantPhone(request.getApplicantPhone().trim());
        application.setDateOfBirth(request.getDateOfBirth());
        application.setAddress(request.getAddress().trim());
        application.setInstitutionOrCompany(
                request.getInstitutionOrCompany() != null && !request.getInstitutionOrCompany().isBlank()
                        ? request.getInstitutionOrCompany().trim()
                        : null
        );
        application.setRouteZone(request.getRouteZone().trim());
        application.setPlanDuration(duration);
        application.setIdProofType(request.getIdProofType().trim());
        application.setIdProofNumber(request.getIdProofNumber().trim());
        application.setPhotoFileName(request.getPhotoFileName());
        application.setDocumentFileName(request.getDocumentFileName());
        application.setValidFrom(validFrom);
        application.setValidUntil(validUntil);
        application.setTotalFare(fare);
        application.setStatus("ACTIVE");
        application.setTransactionRef(transactionRef);
        application.setPaymentMethod(method);
        application.setPaymentStatus(simulatedStatus);

        BusPassApplication savedApp = applicationRepository.save(application);

        // 2. Build and save Payment record into 'payments'
        Payment payment = new Payment();
        payment.setApplication(savedApp);
        payment.setTransactionRef(transactionRef);
        payment.setPaymentMethod(method);
        payment.setAmount(fare);
        payment.setCurrency("INR");
        payment.setPaymentStatus(simulatedStatus);

        Payment savedPayment = paymentRepository.save(payment);

        return buildResponse(savedApp, savedPayment);
    }

    public List<ApplicationResponse> getApplicationsByEmail(String email) {
        List<BusPassApplication> applications =
                applicationRepository.findByApplicantEmailOrderByCreatedAtDesc(email.trim().toLowerCase());

        return applications.stream().map(app -> {
            Payment payment = paymentRepository.findByApplicationId(app.getId()).orElse(null);
            return buildResponse(app, payment);
        }).toList();
    }

    /**
     * Returns all issued bus passes (used by GET /api/admin/passes).
     */
    public List<ApplicationResponse> getAllApplications() {
        return applicationRepository.findAllByOrderByCreatedAtDesc().stream().map(app -> {
            Payment payment = paymentRepository.findByApplicationId(app.getId()).orElse(null);
            return buildResponse(app, payment);
        }).toList();
    }

    private ApplicationResponse buildResponse(BusPassApplication app, Payment payment) {
        ApplicationResponse response = new ApplicationResponse();
        response.setApplicationId(app.getId());
        response.setUserId(app.getUser() != null ? app.getUser().getId() : null);
        response.setPassNumber(app.getPassNumber());
        response.setCategoryName(app.getCategory().getName());
        response.setApplicantName(app.getApplicantName());
        response.setApplicantEmail(app.getApplicantEmail());
        response.setApplicantPhone(app.getApplicantPhone());
        response.setInstitutionOrCompany(app.getInstitutionOrCompany());
        response.setRouteZone(app.getRouteZone());
        response.setPlanDuration(app.getPlanDuration());
        response.setIdProofType(app.getIdProofType());
        response.setIdProofNumber(app.getIdProofNumber());
        response.setValidFrom(app.getValidFrom());
        response.setValidUntil(app.getValidUntil());
        response.setTotalFare(app.getTotalFare());
        response.setStatus(app.getStatus());
        response.setTransactionRef(app.getTransactionRef());
        response.setPaymentMethod(app.getPaymentMethod());
        response.setPaymentStatus(app.getPaymentStatus());

        if (payment != null) {
            response.setTransactionRef(payment.getTransactionRef());
            response.setPaymentMethod(payment.getPaymentMethod());
            response.setPaymentStatus(payment.getPaymentStatus());
            response.setPaidAt(payment.getPaidAt());
        }
        return response;
    }

    private String generatePassNumber() {
        int code = ThreadLocalRandom.current().nextInt(100000, 999999);
        return "KA-BLR-" + LocalDate.now().getYear() + "-" + code;
    }

    private String generateTransactionRef() {
        int code = ThreadLocalRandom.current().nextInt(100000, 999999);
        return "TXN-FREE-" + code;
    }
}
