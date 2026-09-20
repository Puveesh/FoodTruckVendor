package com.example.backend.model;

import java.time.LocalDate;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;

@Entity
@Table(name = "reviews")
@Schema(description = "Application Review Details")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    @Schema(example = "APPROVED")
    private String reviewStatus;

    @Column(length = 1000)
    @Schema(example = "All submitted documents are valid.")
    private String comments;

    @Column(nullable = false)
    private LocalDate reviewDate;

    /*
     * Application being reviewed
     */
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;

    /*
     * Reviewer who performed the review
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reviewer_id", nullable = false)
    private User reviewer;

    public Review() {
    }

    public Review(Integer id,
                  String reviewStatus,
                  String comments,
                  LocalDate reviewDate,
                  Application application,
                  User reviewer) {

        this.id = id;
        this.reviewStatus = reviewStatus;
        this.comments = comments;
        this.reviewDate = reviewDate;
        this.application = application;
        this.reviewer = reviewer;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getReviewStatus() {
        return reviewStatus;
    }

    public void setReviewStatus(String reviewStatus) {
        this.reviewStatus = reviewStatus;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public LocalDate getReviewDate() {
        return reviewDate;
    }

    public void setReviewDate(LocalDate reviewDate) {
        this.reviewDate = reviewDate;
    }

    public Application getApplication() {
        return application;
    }

    public void setApplication(Application application) {
        this.application = application;
    }

    public User getReviewer() {
        return reviewer;
    }

    public void setReviewer(User reviewer) {
        this.reviewer = reviewer;
    }
}