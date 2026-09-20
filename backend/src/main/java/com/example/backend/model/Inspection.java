package com.example.backend.model;

import java.time.LocalDate;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;

@Entity
@Table(name = "inspections")
@Schema(description = "Food Truck Inspection Details")
public class Inspection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    @Schema(example = "2026-07-20")
    private LocalDate inspectionDate;

    @Column(nullable = false)
    @Schema(example = "PASSED")
    private String inspectionStatus;

    @Column(length = 1000)
    @Schema(example = "Vehicle and kitchen satisfy all safety regulations.")
    private String inspectionNotes;

    @Column
    @Schema(example = "InspectionReport.pdf")
    private String reportFile;

    /*
     * Application being inspected
     */
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;

    /*
     * Inspector assigned
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "inspector_id", nullable = false)
    private User inspector;

    public Inspection() {
    }

    public Inspection(Integer id,
                      LocalDate inspectionDate,
                      String inspectionStatus,
                      String inspectionNotes,
                      String reportFile,
                      Application application,
                      User inspector) {

        this.id = id;
        this.inspectionDate = inspectionDate;
        this.inspectionStatus = inspectionStatus;
        this.inspectionNotes = inspectionNotes;
        this.reportFile = reportFile;
        this.application = application;
        this.inspector = inspector;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public LocalDate getInspectionDate() {
        return inspectionDate;
    }

    public void setInspectionDate(LocalDate inspectionDate) {
        this.inspectionDate = inspectionDate;
    }

    public String getInspectionStatus() {
        return inspectionStatus;
    }

    public void setInspectionStatus(String inspectionStatus) {
        this.inspectionStatus = inspectionStatus;
    }

    public String getInspectionNotes() {
        return inspectionNotes;
    }

    public void setInspectionNotes(String inspectionNotes) {
        this.inspectionNotes = inspectionNotes;
    }

    public String getReportFile() {
        return reportFile;
    }

    public void setReportFile(String reportFile) {
        this.reportFile = reportFile;
    }

    public Application getApplication() {
        return application;
    }

    public void setApplication(Application application) {
        this.application = application;
    }

    public User getInspector() {
        return inspector;
    }

    public void setInspector(User inspector) {
        this.inspector = inspector;
    }
}