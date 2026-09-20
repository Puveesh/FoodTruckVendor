package com.example.backend.dto;

import java.time.LocalDate;

public class ApplicationSummaryResponse {

    private Integer id;
    private Integer vendorId;
    private String applicationNumber;
    private LocalDate applicationDate;
    private String status;
    private String remarks;
    private String reviewStatus;
    private String inspectionStatus;
    private String vendorName;
    private String name;
    private String cuisineSpecialties;
    private String operatingRegion;
    private String menuHighlights;
    private String phoneNumber;

    public ApplicationSummaryResponse() {
    }

    public ApplicationSummaryResponse(Integer id,
                                      Integer vendorId,
                                      String applicationNumber,
                                      LocalDate applicationDate,
                                      String status,
                                      String remarks,
                                      String reviewStatus,
                                      String inspectionStatus,
                                      String vendorName) {
        this.id = id;
        this.vendorId = vendorId;
        this.applicationNumber = applicationNumber;
        this.applicationDate = applicationDate;
        this.status = status;
        this.remarks = remarks;
        this.reviewStatus = reviewStatus;
        this.inspectionStatus = inspectionStatus;
        this.vendorName = vendorName;
        this.name = vendorName;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getVendorId() {
        return vendorId;
    }

    public void setVendorId(Integer vendorId) {
        this.vendorId = vendorId;
    }

    public String getApplicationNumber() {
        return applicationNumber;
    }

    public void setApplicationNumber(String applicationNumber) {
        this.applicationNumber = applicationNumber;
    }

    public LocalDate getApplicationDate() {
        return applicationDate;
    }

    public void setApplicationDate(LocalDate applicationDate) {
        this.applicationDate = applicationDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public String getReviewStatus() {
        return reviewStatus;
    }

    public void setReviewStatus(String reviewStatus) {
        this.reviewStatus = reviewStatus;
    }

    public String getInspectionStatus() {
        return inspectionStatus;
    }

    public void setInspectionStatus(String inspectionStatus) {
        this.inspectionStatus = inspectionStatus;
    }

    public String getVendorName() {
        return vendorName;
    }

    public void setVendorName(String vendorName) {
        this.vendorName = vendorName;
    }

    public String getName() {
        return name != null ? name : vendorName;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCuisineSpecialties() {
        return cuisineSpecialties;
    }

    public void setCuisineSpecialties(String cuisineSpecialties) {
        this.cuisineSpecialties = cuisineSpecialties;
    }

    public String getOperatingRegion() {
        return operatingRegion;
    }

    public void setOperatingRegion(String operatingRegion) {
        this.operatingRegion = operatingRegion;
    }

    public String getMenuHighlights() {
        return menuHighlights;
    }

    public void setMenuHighlights(String menuHighlights) {
        this.menuHighlights = menuHighlights;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
}
