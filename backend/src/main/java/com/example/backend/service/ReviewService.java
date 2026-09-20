package com.example.backend.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.model.Review;
import com.example.backend.repository.ReviewRepo;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepo repo;

    // Create Review
    public Review createReview(Review review) {

        if (review == null) {
            throw new IllegalArgumentException("Review cannot be null.");
        }

        if (review.getReviewDate() == null) {
            review.setReviewDate(LocalDate.now());
        }

        if (review.getReviewStatus() == null
                || review.getReviewStatus().isBlank()) {

            review.setReviewStatus("PENDING");
        }

        if (review.getComments() == null) {
            review.setComments("Waiting for review.");
        }

        return repo.save(review);
    }

    // Get All Reviews
    public List<Review> getAllReviews() {
        return repo.findAll();
    }

    // Get Review By ID
    public Review getReviewById(int id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Review not found with ID : " + id));
    }

    // Update Review
    public Review updateReview(int id, Review review) {

        Review existingReview = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Review not found with ID : " + id));

        existingReview.setReviewStatus(review.getReviewStatus());
        existingReview.setComments(review.getComments());
        existingReview.setReviewDate(review.getReviewDate());
        existingReview.setApplication(review.getApplication());
        existingReview.setReviewer(review.getReviewer());

        return repo.save(existingReview);
    }

    // Delete Review
    public String deleteReview(int id) {

        Review review = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Review not found with ID : " + id));

        repo.delete(review);

        return "Review deleted successfully.";
    }

    // Get Reviews By Reviewer
    public List<Review> getReviewsByReviewer(int reviewerId) {

        return repo.findAll()
                .stream()
                .filter(r -> r.getReviewer() != null
                        && r.getReviewer().getId() == reviewerId)
                .toList();
    }

    // Get Reviews By Status
    public List<Review> getReviewsByStatus(String status) {

        return repo.findByReviewStatusIgnoreCase(status);
    }

    // Approve Review
    public Review approveReview(int id) {

        Review review = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Review not found with ID : " + id));

        review.setReviewStatus("APPROVED");

        return repo.save(review);
    }

    // Reject Review
    public Review rejectReview(int id, String comments) {

        Review review = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Review not found with ID : " + id));

        review.setReviewStatus("REJECTED");
        review.setComments(comments);

        return repo.save(review);
    }

}