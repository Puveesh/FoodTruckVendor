package com.example.backend.model;

import java.time.LocalDate;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;

@Entity
@Table(name = "documents")
@Schema(description = "Vendor Uploaded Documents")
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    @Schema(example = "Trade License")
    private String documentType;

    @Column(nullable = false)
    @Schema(example = "trade_license.pdf")
    private String fileName;

    @Column(nullable = false)
    @Schema(example = "/uploads/trade_license.pdf")
    private String filePath;

    @Column(nullable = false)
    private LocalDate uploadDate;

    @Column(nullable = false)
    @Schema(example = "PENDING")
    private String verificationStatus;

    @Column(length = 1000)
    @Schema(example = "Waiting for reviewer verification.")
    private String reviewerComments;

    /*
     * Application to which this document belongs
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;

    public Document() {
    }

    public Document(Integer id,
                    String documentType,
                    String fileName,
                    String filePath,
                    LocalDate uploadDate,
                    String verificationStatus,
                    String reviewerComments,
                    Application application) {

        this.id = id;
        this.documentType = documentType;
        this.fileName = fileName;
        this.filePath = filePath;
        this.uploadDate = uploadDate;
        this.verificationStatus = verificationStatus;
        this.reviewerComments = reviewerComments;
        this.application = application;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getDocumentType() {
        return documentType;
    }

    public void setDocumentType(String documentType) {
        this.documentType = documentType;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getFilePath() {
        return filePath;
    }

    public void setFilePath(String filePath) {
        this.filePath = filePath;
    }

    public LocalDate getUploadDate() {
        return uploadDate;
    }

    public void setUploadDate(LocalDate uploadDate) {
        this.uploadDate = uploadDate;
    }

    public String getVerificationStatus() {
        return verificationStatus;
    }

    public void setVerificationStatus(String verificationStatus) {
        this.verificationStatus = verificationStatus;
    }

    public String getReviewerComments() {
        return reviewerComments;
    }

    public void setReviewerComments(String reviewerComments) {
        this.reviewerComments = reviewerComments;
    }

    public Application getApplication() {
        return application;
    }

    public void setApplication(Application application) {
        this.application = application;
    }

}