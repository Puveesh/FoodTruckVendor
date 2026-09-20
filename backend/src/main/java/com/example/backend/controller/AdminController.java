package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.backend.model.Application;
import com.example.backend.model.User;
import com.example.backend.repository.UserRepo;
import com.example.backend.service.ApplicationService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/admin")
@Tag(name = "Admin API", description = "Administrator Operations")
@PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
public class AdminController {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ApplicationService applicationService;

    @Operation(summary = "Get All Users")
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {

        return new ResponseEntity<>(
                userRepo.findAll(),
                HttpStatus.OK);
    }

    @Operation(summary = "Get User By ID")
    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(
            @PathVariable Integer id) {

        User user = userRepo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @Operation(summary = "Delete User")
    @DeleteMapping("/users/{id}")
    public ResponseEntity<String> deleteUser(
            @PathVariable Integer id) {

        User user = userRepo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        userRepo.delete(user);

        return new ResponseEntity<>(
                "User deleted successfully.",
                HttpStatus.OK);
    }
    // APPLICATION MANAGEMENT

    @Operation(summary = "Get All Applications")
    @GetMapping("/applications")
    public ResponseEntity<List<Application>> getApplications() {

        return new ResponseEntity<>(
                applicationService.getAllApplications(),
                HttpStatus.OK);
    }

    @Operation(summary = "Get Pending Applications")
    @GetMapping("/applications/pending")
    public ResponseEntity<List<Application>> getPendingApplications() {

        return new ResponseEntity<>(
                applicationService.getApplicationsByStatus("PENDING"),
                HttpStatus.OK);
    }

    @Operation(summary = "Get Approved Applications")
    @GetMapping("/applications/approved")
    public ResponseEntity<List<Application>> getApprovedApplications() {

        return new ResponseEntity<>(
                applicationService.getApplicationsByStatus("APPROVED"),
                HttpStatus.OK);
    }

    @Operation(summary = "Get Rejected Applications")
    @GetMapping("/applications/rejected")
    public ResponseEntity<List<Application>> getRejectedApplications() {

        return new ResponseEntity<>(
                applicationService.getApplicationsByStatus("REJECTED"),
                HttpStatus.OK);
    }

}