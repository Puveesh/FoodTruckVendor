package com.example.backend.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.backend.model.Application;
import com.example.backend.model.Document;
import com.example.backend.model.Inspection;
import com.example.backend.model.Review;
import com.example.backend.repository.ApplicationRepo;
import com.example.backend.repository.DocumentRepo;
import com.example.backend.repository.FoodTruckVendorRepo;
import com.example.backend.repository.InspectionRepo;
import com.example.backend.repository.NotificationRepo;
import com.example.backend.repository.ReviewRepo;
import com.example.backend.repository.UserRepo;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/reports")
@Tag(name = "Reports API", description = "Reports and Analytics")
@PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
public class ReportController {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private FoodTruckVendorRepo vendorRepo;

    @Autowired
    private ApplicationRepo applicationRepo;

    @Autowired
    private DocumentRepo documentRepo;

    @Autowired
    private ReviewRepo reviewRepo;

    @Autowired
    private InspectionRepo inspectionRepo;

    @Autowired
    private NotificationRepo notificationRepo;

    // =========================
    // SUMMARY REPORT
    // =========================

    @Operation(summary = "System Summary Report")
    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummaryReport() {

        Map<String, Object> report = new HashMap<>();

        report.put("Total Users", userRepo.count());
        report.put("Total Vendors", vendorRepo.count());
        report.put("Total Applications", applicationRepo.count());
        report.put("Total Documents", documentRepo.count());
        report.put("Total Reviews", reviewRepo.count());
        report.put("Total Inspections", inspectionRepo.count());
        report.put("Total Notifications", notificationRepo.count());

        return ResponseEntity.ok(report);
    }

    // =========================
    // APPLICATION REPORT
    // =========================

    @Operation(summary = "Application Report")
    @GetMapping("/applications")
    public ResponseEntity<List<Application>> getApplicationReport() {

        return ResponseEntity.ok(applicationRepo.findAll());
    }

    // =========================
    // DOCUMENT REPORT
    // =========================

    @Operation(summary = "Document Report")
    @GetMapping("/documents")
    public ResponseEntity<List<Document>> getDocumentReport() {

        return ResponseEntity.ok(documentRepo.findAll());
    }

    // =========================
    // REVIEW REPORT
    // =========================

    @Operation(summary = "Review Report")
    @GetMapping("/reviews")
    public ResponseEntity<List<Review>> getReviewReport() {

        return ResponseEntity.ok(reviewRepo.findAll());
    }

    // =========================
    // INSPECTION REPORT
    // =========================

    @Operation(summary = "Inspection Report")
    @GetMapping("/inspections")
    public ResponseEntity<List<Inspection>> getInspectionReport() {

        return ResponseEntity.ok(inspectionRepo.findAll());
    }

    // =========================
    // STATUS REPORT
    // =========================

    @Operation(summary = "Application Status Report")
    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> getStatusReport() {

        Map<String, Object> report = new HashMap<>();

        report.put("Pending",
                applicationRepo.findByStatusIgnoreCase("PENDING").size());

        report.put("Approved",
                applicationRepo.findByStatusIgnoreCase("APPROVED").size());

        report.put("Rejected",
                applicationRepo.findByStatusIgnoreCase("REJECTED").size());

        return ResponseEntity.ok(report);
    }

}