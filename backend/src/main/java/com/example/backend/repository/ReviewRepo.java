package com.example.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.model.Application;
import com.example.backend.model.Review;
import com.example.backend.model.User;

public interface ReviewRepo extends JpaRepository<Review, Integer> {

    Review findByApplication(Application application);

    List<Review> findByReviewer(User reviewer);

    List<Review> findByReviewStatusIgnoreCase(String reviewStatus);

}