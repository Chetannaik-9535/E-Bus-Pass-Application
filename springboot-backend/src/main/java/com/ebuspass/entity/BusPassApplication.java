package com.ebuspass.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * BusPassApplication Entity mapped to 'bus_passes' in MySQL.
 * Stores all applicant details, selected category, validity dates, and simulated payment info.
 */
@Entity
@Table(name = "bus_passes")
public class BusPassApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Human-readable E-Pass ID (e.g., KA-BLR-2026-482190)
    @Column(name = "pass_number", nullable = false, unique = true, length = 40)
    private String passNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "category_id", nullable = false)
    private PassCategory category;

    @Column(name = "applicant_name", nullable = false, length = 120)
    private String applicantName;

    @Column(name = "applicant_email", nullable = false, length = 160)
    private String applicantEmail;

    @Column(name = "applicant_phone", nullable = false, length = 25)
    private String applicantPhone;

    @Column(name = "date_of_birth", nullable = false)
    private LocalDate dateOfBirth;

    @Column(nullable = false, length = 300)
    private String address;

    @Column(name = "institution_or_company", length = 160)
    private String institutionOrCompany;

    @Column(name = "route_zone", nullable = false, length = 160)
    private String routeZone;

    @Column(name = "plan_duration", nullable = false, length = 20)
    private String planDuration;

    @Column(name = "id_proof_type", nullable = false, length = 60)
    private String idProofType;

    @Column(name = "id_proof_number", nullable = false, length = 80)
    private String idProofNumber;

    @Column(name = "photo_file_name", length = 255)
    private String photoFileName;

    @Column(name = "document_file_name", length = 255)
    private String documentFileName;

    @Column(name = "valid_from", nullable = false)
    private LocalDate validFrom;

    @Column(name = "valid_until", nullable = false)
    private LocalDate validUntil;

    @Column(name = "total_fare", nullable = false, precision = 10, scale = 2)
    private BigDecimal totalFare;

    @Column(nullable = false, length = 30)
    private String status = "ACTIVE";

    @Column(name = "transaction_ref", length = 60)
    private String transactionRef;

    @Column(name = "payment_method", length = 40)
    private String paymentMethod;

    @Column(name = "payment_status", nullable = false, length = 40)
    private String paymentStatus = "PAID - DEMO/FREE";

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public BusPassApplication() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPassNumber() { return passNumber; }
    public void setPassNumber(String passNumber) { this.passNumber = passNumber; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public PassCategory getCategory() { return category; }
    public void setCategory(PassCategory category) { this.category = category; }

    public String getApplicantName() { return applicantName; }
    public void setApplicantName(String applicantName) { this.applicantName = applicantName; }

    public String getApplicantEmail() { return applicantEmail; }
    public void setApplicantEmail(String applicantEmail) { this.applicantEmail = applicantEmail; }

    public String getApplicantPhone() { return applicantPhone; }
    public void setApplicantPhone(String applicantPhone) { this.applicantPhone = applicantPhone; }

    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(LocalDate dateOfBirth) { this.dateOfBirth = dateOfBirth; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getInstitutionOrCompany() { return institutionOrCompany; }
    public void setInstitutionOrCompany(String institutionOrCompany) { this.institutionOrCompany = institutionOrCompany; }

    public String getRouteZone() { return routeZone; }
    public void setRouteZone(String routeZone) { this.routeZone = routeZone; }

    public String getPlanDuration() { return planDuration; }
    public void setPlanDuration(String planDuration) { this.planDuration = planDuration; }

    public String getIdProofType() { return idProofType; }
    public void setIdProofType(String idProofType) { this.idProofType = idProofType; }

    public String getIdProofNumber() { return idProofNumber; }
    public void setIdProofNumber(String idProofNumber) { this.idProofNumber = idProofNumber; }

    public String getPhotoFileName() { return photoFileName; }
    public void setPhotoFileName(String photoFileName) { this.photoFileName = photoFileName; }

    public String getDocumentFileName() { return documentFileName; }
    public void setDocumentFileName(String documentFileName) { this.documentFileName = documentFileName; }

    public LocalDate getValidFrom() { return validFrom; }
    public void setValidFrom(LocalDate validFrom) { this.validFrom = validFrom; }

    public LocalDate getValidUntil() { return validUntil; }
    public void setValidUntil(LocalDate validUntil) { this.validUntil = validUntil; }

    public BigDecimal getTotalFare() { return totalFare; }
    public void setTotalFare(BigDecimal totalFare) { this.totalFare = totalFare; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getTransactionRef() { return transactionRef; }
    public void setTransactionRef(String transactionRef) { this.transactionRef = transactionRef; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

    public String getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(String paymentStatus) { this.paymentStatus = paymentStatus; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
