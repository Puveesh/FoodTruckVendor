package com.example.backend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
@RequestMapping("/dashboard")
@Tag(name = "Dashboard API", description = "Dashboard Statistics")
public class DashboardController {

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

    @Operation(summary = "Get Dashboard Statistics")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @GetMapping
    public Map<String, Object> getDashboard() {

        Map<String, Object> dashboard = new HashMap<>();

        dashboard.put("Total Users", userRepo.count());

        dashboard.put("Total Vendors", vendorRepo.count());

        dashboard.put("Total Applications", applicationRepo.count());

        dashboard.put("Pending Applications",
                applicationRepo.findByStatusIgnoreCase("PENDING").size());

        dashboard.put("Approved Applications",
                applicationRepo.findByStatusIgnoreCase("APPROVED").size());

        dashboard.put("Rejected Applications",
                applicationRepo.findByStatusIgnoreCase("REJECTED").size());

        dashboard.put("Total Documents",
                documentRepo.count());

        dashboard.put("Pending Documents",
                documentRepo.findByVerificationStatusIgnoreCase("PENDING").size());

        dashboard.put("Verified Documents",
                documentRepo.findByVerificationStatusIgnoreCase("VERIFIED").size());

        dashboard.put("Total Reviews",
                reviewRepo.count());

        dashboard.put("Approved Reviews",
                reviewRepo.findByReviewStatusIgnoreCase("APPROVED").size());

        dashboard.put("Rejected Reviews",
                reviewRepo.findByReviewStatusIgnoreCase("REJECTED").size());

        dashboard.put("Total Inspections",
                inspectionRepo.count());

        dashboard.put("Passed Inspections",
                inspectionRepo.findByInspectionStatusIgnoreCase("PASSED").size());

        dashboard.put("Failed Inspections",
                inspectionRepo.findByInspectionStatusIgnoreCase("FAILED").size());

        dashboard.put("Total Notifications",
                notificationRepo.count());

        dashboard.put("Unread Notifications",
                notificationRepo.findByIsRead(false).size());

        return dashboard;
    }

}