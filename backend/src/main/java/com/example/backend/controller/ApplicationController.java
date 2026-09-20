package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.backend.dto.ApplicationSummaryResponse;
import com.example.backend.model.Application;
import com.example.backend.service.ApplicationService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/applications")
@Tag(name = "Application API", description = "Operations related to Food Truck License Applications")
public class ApplicationController {

    @Autowired
    private ApplicationService service;

    // Get Applications for Currently Logged-in Vendor
    @Operation(summary = "Get applications submitted by currently authenticated vendor")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN','SUPER_ADMIN')")
    @GetMapping("/my-applications")
    public ResponseEntity<List<ApplicationSummaryResponse>> getMyApplications() {

        return new ResponseEntity<>(
                service.getMyApplications(),
                HttpStatus.OK);
    }

    // Create Application
    @Operation(summary = "Create a new Application")
    @PreAuthorize("hasRole('VENDOR')")
    @PostMapping
    public ResponseEntity<Application> createApplication(
            @RequestBody Application application) {

        return new ResponseEntity<>(
                service.createApplication(application),
                HttpStatus.CREATED);
    }

    // Get All Applications
    @Operation(summary = "Get all Applications")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER','INSPECTOR')")
    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {

        return new ResponseEntity<>(
                service.getAllApplications(),
                HttpStatus.OK);
    }

    // Get Application By ID
    @Operation(summary = "Get Application By ID")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN','SUPER_ADMIN','REVIEWER','INSPECTOR')")
    @GetMapping("/{id}")
    public ResponseEntity<Application> getApplicationById(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.getApplicationById(id),
                HttpStatus.OK);
    }

    // Update Application
    @Operation(summary = "Update Application")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN','SUPER_ADMIN','REVIEWER','INSPECTOR')")
    @PutMapping("/{id}")
    public ResponseEntity<Application> updateApplication(
            @PathVariable int id,
            @RequestBody Application application) {

        return new ResponseEntity<>(
                service.updateApplication(id, application),
                HttpStatus.OK);
    }

    // Delete Application
    @Operation(summary = "Delete Application")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteApplication(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.deleteApplication(id),
                HttpStatus.OK);
    }

    // Get Applications By Status
    @Operation(summary = "Get Applications By Status")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER','INSPECTOR')")
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Application>> getApplicationsByStatus(
            @PathVariable String status) {

        return new ResponseEntity<>(
                service.getApplicationsByStatus(status),
                HttpStatus.OK);
    }

    // Get Applications By Reviewer
    @Operation(summary = "Get Applications Assigned To Reviewer")
    @PreAuthorize("hasAnyRole('REVIEWER','ADMIN','SUPER_ADMIN')")
    @GetMapping("/reviewer/{reviewerId}")
    public ResponseEntity<List<Application>> getApplicationsByReviewer(
            @PathVariable int reviewerId) {

        return new ResponseEntity<>(
                service.getApplicationsByReviewer(reviewerId),
                HttpStatus.OK);
    }

    // Get Applications By Inspector
    @Operation(summary = "Get Applications Assigned To Inspector")
    @PreAuthorize("hasAnyRole('INSPECTOR','ADMIN','SUPER_ADMIN')")
    @GetMapping("/inspector/{inspectorId}")
    public ResponseEntity<List<Application>> getApplicationsByInspector(
            @PathVariable int inspectorId) {

        return new ResponseEntity<>(
                service.getApplicationsByInspector(inspectorId),
                HttpStatus.OK);
    }

}