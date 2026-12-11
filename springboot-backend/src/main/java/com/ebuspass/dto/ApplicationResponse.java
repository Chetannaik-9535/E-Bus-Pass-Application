package com.ebuspass.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * DTO returned to React after Bus Pass Application & Simulated Payment completes,
 * and used by /api/admin/passes to inspect issued passes.
 */
public class ApplicationResponse {

    private Long applicationId;
    private Long userId;
    private String passNumber;
    private String categoryName;
    private String applicantName;
    private String applicantEmail;
    private String applicantPhone;
    private String institutionOrCompany;
    private String routeZone;
    private String planDuration;
    private String idProofType;
    private String idProofNumber;
    private LocalDate validFrom;
    private LocalDate validUntil;
    private BigDecimal totalFare;
    private String status;
    private String transactionRef;
    private String paymentMethod;
    private String paymentStatus;
    private LocalDateTime paidAt;

    public Long getApplicationId() { return applicationId; }
    public void setApplicationId(Long applicationId) { this.applicationId = applicationId; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getPassNumber() { return passNumber; }
    public void setPassNumber(String passNumber) { this.passNumber = passNumber; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }

    public String getApplicantName() { return applicantName; }
    public void setApplicantName(String applicantName) { this.applicantName = applicantName; }

    public String getApplicantEmail() { return applicantEmail; }
    public void setApplicantEmail(String applicantEmail) { this.applicantEmail = applicantEmail; }

    public String getApplicantPhone() { return applicantPhone; }
    public void setApplicantPhone(String applicantPhone) { this.applicantPhone = applicantPhone; }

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

    public LocalDateTime getPaidAt() { return paidAt; }
    public void setPaidAt(LocalDateTime paidAt) { this.paidAt = paidAt; }
}
