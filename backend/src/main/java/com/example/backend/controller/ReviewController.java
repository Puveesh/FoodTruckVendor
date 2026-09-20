package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.backend.model.Review;
import com.example.backend.service.ReviewService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/reviews")
@Tag(name = "Review API", description = "Operations related to Application Reviews")
public class ReviewController {

    @Autowired
    private ReviewService service;

    // Create Review
    @Operation(summary = "Create Review")
    @PreAuthorize("hasRole('REVIEWER')")
    @PostMapping
    public ResponseEntity<Review> createReview(
            @RequestBody Review review) {

        return new ResponseEntity<>(
                service.createReview(review),
                HttpStatus.CREATED);
    }

    // Get All Reviews
    @Operation(summary = "Get All Reviews")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER')")
    @GetMapping
    public ResponseEntity<List<Review>> getAllReviews() {

        return new ResponseEntity<>(
                service.getAllReviews(),
                HttpStatus.OK);
    }

    // Get Review By ID
    @Operation(summary = "Get Review By ID")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER')")
    @GetMapping("/{id}")
    public ResponseEntity<Review> getReviewById(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.getReviewById(id),
                HttpStatus.OK);
    }

    // Update Review
    @Operation(summary = "Update Review")
    @PreAuthorize("hasRole('REVIEWER')")
    @PutMapping("/{id}")
    public ResponseEntity<Review> updateReview(
            @PathVariable int id,
            @RequestBody Review review) {

        return new ResponseEntity<>(
                service.updateReview(id, review),
                HttpStatus.OK);
    }

    // Delete Review
    @Operation(summary = "Delete Review")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteReview(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.deleteReview(id),
                HttpStatus.OK);
    }

    // Get Reviews By Reviewer
    @Operation(summary = "Get Reviews By Reviewer")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER')")
    @GetMapping("/reviewer/{reviewerId}")
    public ResponseEntity<List<Review>> getReviewsByReviewer(
            @PathVariable int reviewerId) {

        return new ResponseEntity<>(
                service.getReviewsByReviewer(reviewerId),
                HttpStatus.OK);
    }

    // Get Reviews By Status
    @Operation(summary = "Get Reviews By Status")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER')")
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Review>> getReviewsByStatus(
            @PathVariable String status) {

        return new ResponseEntity<>(
                service.getReviewsByStatus(status),
                HttpStatus.OK);
    }

    // Approve Review
    @Operation(summary = "Approve Review")
    @PreAuthorize("hasRole('REVIEWER')")
    @PutMapping("/{id}/approve")
    public ResponseEntity<Review> approveReview(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.approveReview(id),
                HttpStatus.OK);
    }

    // Reject Review
    @Operation(summary = "Reject Review")
    @PreAuthorize("hasRole('REVIEWER')")
    @PutMapping("/{id}/reject")
    public ResponseEntity<Review> rejectReview(
            @PathVariable int id,
            @RequestParam String comments) {

        return new ResponseEntity<>(
                service.rejectReview(id, comments),
                HttpStatus.OK);
    }

}