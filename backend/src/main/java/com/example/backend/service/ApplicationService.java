package com.example.backend.service;

import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.dto.ApplicationSummaryResponse;
import com.example.backend.model.Application;
import com.example.backend.model.FoodTruckVendor;
import com.example.backend.model.Inspection;
import com.example.backend.model.Review;
import com.example.backend.model.Role;
import com.example.backend.model.User;
import com.example.backend.repository.ApplicationRepo;
import com.example.backend.repository.FoodTruckVendorRepo;
import com.example.backend.repository.InspectionRepo;
import com.example.backend.repository.ReviewRepo;
import com.example.backend.repository.UserRepo;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepo repo;

    @Autowired
    private FoodTruckVendorRepo foodTruckVendorRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ReviewRepo reviewRepo;

    @Autowired
    private InspectionRepo inspectionRepo;

    // Get My Applications for logged-in vendor
    public List<ApplicationSummaryResponse> getMyApplications() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            throw new RuntimeException("User is not authenticated.");
        }

        String username = auth.getName();
        User currentUser = userRepo.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User account not found: " + username));

        List<FoodTruckVendor> vendors = foodTruckVendorRepo.findByUserId(currentUser.getId());
        if (vendors.isEmpty()) {
            return Collections.emptyList();
        }

        // Ensure every vendor record belonging to this user has an Application entry
        for (FoodTruckVendor v : vendors) {
            List<Application> existing = repo.findByVendor(v);
            if (existing.isEmpty()) {
                Application app = new Application();
                app.setApplicationNumber("APP-2026-" + String.format("%04d", v.getId()));
                app.setApplicationDate(LocalDate.now());
                app.setStatus("PENDING");
                app.setRemarks("Application submitted successfully");
                app.setVendor(v);
                repo.save(app);
            }
        }

        List<Application> apps = vendors.stream()
                .flatMap(v -> repo.findByVendor(v).stream())
                .collect(Collectors.toList());

        return apps.stream().map(app -> {
            Review review = reviewRepo.findByApplication(app);
            Inspection inspection = inspectionRepo.findByApplication(app);

            ApplicationSummaryResponse dto = new ApplicationSummaryResponse();
            dto.setId(app.getId()); // Database Application ID
            dto.setVendorId(app.getVendor() != null ? app.getVendor().getId() : app.getId());
            dto.setApplicationNumber(app.getApplicationNumber());
            dto.setApplicationDate(app.getApplicationDate());
            dto.setStatus(app.getStatus());
            dto.setRemarks(app.getRemarks());
            dto.setReviewStatus(review != null ? review.getReviewStatus() : "PENDING");
            dto.setInspectionStatus(inspection != null ? inspection.getInspectionStatus() : "PENDING");
            FoodTruckVendor vendor = app.getVendor();
            if (vendor != null) {
                dto.setVendorName(vendor.getName());
                dto.setName(vendor.getName());
                dto.setCuisineSpecialties(vendor.getCuisineSpecialties());
                dto.setOperatingRegion(vendor.getOperatingRegion());
                dto.setMenuHighlights(vendor.getMenuHighlights());
                dto.setPhoneNumber(vendor.getPhoneNumber());
            } else {
                dto.setVendorName("");
                dto.setName("");
            }
            return dto;
        }).collect(Collectors.toList());
    }

    // Create Application
    public Application createApplication(Application application) {

        if (application == null) {
            throw new IllegalArgumentException("Application cannot be null.");
        }

        if (repo.existsByApplicationNumber(application.getApplicationNumber())) {
            throw new RuntimeException("Application Number already exists.");
        }

        if (application.getApplicationDate() == null) {
            application.setApplicationDate(LocalDate.now());
        }

        if (application.getStatus() == null || application.getStatus().isBlank()) {
            application.setStatus("PENDING");
        }

        if (application.getRemarks() == null) {
            application.setRemarks("Application Submitted");
        }

        return repo.save(application);
    }

    // Get All Applications
    public List<Application> getAllApplications() {
        return repo.findAll();
    }

    // Get Application By ID
    public Application getApplicationById(int id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Application not found with ID : " + id));
    }

    // Update Application
    public Application updateApplication(int id, Application application) {

        Application existingApplication = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Application not found with ID : " + id));

        if (application.getApplicationNumber() != null) {
            existingApplication.setApplicationNumber(application.getApplicationNumber());
        }
        if (application.getApplicationDate() != null) {
            existingApplication.setApplicationDate(application.getApplicationDate());
        }
        if (application.getStatus() != null) {
            existingApplication.setStatus(application.getStatus());
        }
        if (application.getRemarks() != null) {
            existingApplication.setRemarks(application.getRemarks());
        }
        if (application.getVendor() != null) {
            existingApplication.setVendor(application.getVendor());
        }

        // Map Reviewer: explicit payload > current authenticated user if Reviewer
        if (application.getReviewer() != null) {
            existingApplication.setReviewer(application.getReviewer());
        } else {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal())) {
                userRepo.findByUsername(auth.getName()).ifPresent(user -> {
                    if (user.getRole() == Role.REVIEWER && existingApplication.getReviewer() == null) {
                        existingApplication.setReviewer(user);
                    }
                });
            }
        }

        // Map Inspector: explicit payload > current authenticated user if Inspector
        if (application.getInspector() != null) {
            existingApplication.setInspector(application.getInspector());
        } else {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal())) {
                userRepo.findByUsername(auth.getName()).ifPresent(user -> {
                    if (user.getRole() == Role.INSPECTOR && existingApplication.getInspector() == null) {
                        existingApplication.setInspector(user);
                    }
                });
            }
        }

        if (application.getAdmin() != null) {
            existingApplication.setAdmin(application.getAdmin());
        }

        return repo.save(existingApplication);
    }

    // Delete Application
    public String deleteApplication(int id) {

        Application application = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Application not found with ID : " + id));

        repo.delete(application);

        return "Application deleted successfully.";
    }

    // Get Applications By Status
    public List<Application> getApplicationsByStatus(String status) {

        return repo.findByStatusIgnoreCase(status);
    }

    // Get Applications By Reviewer
    public List<Application> getApplicationsByReviewer(int reviewerId) {

        return repo.findAll()
                .stream()
                .filter(a -> a.getReviewer() != null
                        && a.getReviewer().getId() == reviewerId)
                .toList();
    }

    // Get Applications By Inspector
    public List<Application> getApplicationsByInspector(int inspectorId) {

        return repo.findAll()
                .stream()
                .filter(a -> a.getInspector() != null
                        && a.getInspector().getId() == inspectorId)
                .toList();
    }

}