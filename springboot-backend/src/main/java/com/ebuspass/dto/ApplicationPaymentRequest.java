package com.ebuspass.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

/**
 * DTO receiving the Bus Pass Application + Simulated Free Checkout details.
 */
public class ApplicationPaymentRequest {

    private Long userId;

    @NotNull(message = "Pass category is required")
    private Long categoryId;

    @NotBlank(message = "Applicant name is required")
    private String applicantName;

    @NotBlank(message = "Applicant email is required")
    @Email(message = "Please enter a valid email address")
    private String applicantEmail;

    @NotBlank(message = "Applicant phone is required")
    private String applicantPhone;

    @NotNull(message = "Date of birth is required")
    private LocalDate dateOfBirth;

    @NotBlank(message = "Address is required")
    private String address;

    // Optional Bengaluru college or tech park / company name
    private String institutionOrCompany;

    @NotBlank(message = "Route zone is required")
    private String routeZone;

    @NotBlank(message = "Plan duration is required")
    private String planDuration;

    @NotBlank(message = "ID proof type is required")
    private String idProofType;

    @NotBlank(message = "ID proof number is required")
    private String idProofNumber;

    private String photoFileName;
    private String documentFileName;

    @NotBlank(message = "Payment method is required")
    private String paymentMethod;

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }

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

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
}
