package com.example.backend.model;

import java.time.LocalDate;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;

@Entity
@Table(name = "applications")
@Schema(description = "Food Truck License Application")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true)
    @Schema(example = "APP-2026-1001")
    private String applicationNumber;

    @Column(nullable = false)
    @Schema(example = "2026-07-16")
    private LocalDate applicationDate;

    @Column(nullable = false)
    @Schema(example = "PENDING")
    private String status;

    @Column(length = 1000)
    @Schema(example = "Waiting for reviewer assignment")
    private String remarks;

    /*
     * Vendor who submitted the application
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vendor_id", nullable = false)
    private FoodTruckVendor vendor;

    /*
     * Reviewer assigned by Admin
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reviewer_id")
    private User reviewer;

    /*
     * Inspector assigned by Admin
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "inspector_id")
    private User inspector;

    /*
     * Admin who finally approved/rejected
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "admin_id")
    private User admin;

    public Application() {
    }

    public Application(Integer id,
                       String applicationNumber,
                       LocalDate applicationDate,
                       String status,
                       String remarks,
                       FoodTruckVendor vendor,
                       User reviewer,
                       User inspector,
                       User admin) {

        this.id = id;
        this.applicationNumber = applicationNumber;
        this.applicationDate = applicationDate;
        this.status = status;
        this.remarks = remarks;
        this.vendor = vendor;
        this.reviewer = reviewer;
        this.inspector = inspector;
        this.admin = admin;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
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

    public FoodTruckVendor getVendor() {
        return vendor;
    }

    public void setVendor(FoodTruckVendor vendor) {
        this.vendor = vendor;
    }

    public User getReviewer() {
        return reviewer;
    }

    public void setReviewer(User reviewer) {
        this.reviewer = reviewer;
    }

    public User getInspector() {
        return inspector;
    }

    public void setInspector(User inspector) {
        this.inspector = inspector;
    }

    public User getAdmin() {
        return admin;
    }

    public void setAdmin(User admin) {
        this.admin = admin;
    }

}