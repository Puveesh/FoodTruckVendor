package com.example.backend.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.backend.model.Inspection;
import com.example.backend.repository.ApplicationRepo;
import com.example.backend.repository.InspectionRepo;
import com.example.backend.repository.UserRepo;

@Service
public class InspectionService {

    @Autowired
    private InspectionRepo repo;

    @Autowired
    private ApplicationRepo applicationRepo;

    @Autowired
    private UserRepo userRepo;

    // Create Inspection
    public Inspection createInspection(Inspection inspection) {

        if (inspection == null) {
            throw new IllegalArgumentException("Inspection cannot be null.");
        }

        if (inspection.getInspectionDate() == null) {
            inspection.setInspectionDate(LocalDate.now());
        }

        if (inspection.getInspectionStatus() == null
                || inspection.getInspectionStatus().isBlank()) {
            inspection.setInspectionStatus("SCHEDULED");
        }

        if (inspection.getInspectionNotes() == null) {
            inspection.setInspectionNotes("Inspection scheduled.");
        }

        // Auto-map Inspector from SecurityContext if not explicitly provided
        if (inspection.getInspector() == null) {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal())) {
                userRepo.findByUsername(auth.getName()).ifPresent(user -> {
                    inspection.setInspector(user);
                });
            }
        }

        // Ensure application entity is managed & update inspector on application
        if (inspection.getApplication() != null && inspection.getApplication().getId() != null) {
            applicationRepo.findById(inspection.getApplication().getId()).ifPresent(app -> {
                inspection.setApplication(app);
                if (inspection.getInspector() != null) {
                    app.setInspector(inspection.getInspector());
                    applicationRepo.save(app);
                }
            });
        }

        return repo.save(inspection);
    }

    // Get All Inspections
    public List<Inspection> getAllInspections() {
        return repo.findAll();
    }

    // Get Inspection By ID
    public Inspection getInspectionById(int id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Inspection not found with ID : " + id));
    }

    // Update Inspection
    public Inspection updateInspection(int id, Inspection inspection) {

        Inspection existingInspection = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Inspection not found with ID : " + id));

        existingInspection.setInspectionDate(inspection.getInspectionDate());
        existingInspection.setInspectionStatus(inspection.getInspectionStatus());
        existingInspection.setInspectionNotes(inspection.getInspectionNotes());
        existingInspection.setReportFile(inspection.getReportFile());
        existingInspection.setApplication(inspection.getApplication());
        existingInspection.setInspector(inspection.getInspector());

        return repo.save(existingInspection);
    }

    // Delete Inspection
    public String deleteInspection(int id) {

        Inspection inspection = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Inspection not found with ID : " + id));

        repo.delete(inspection);

        return "Inspection deleted successfully.";
    }

    // Get Inspections By Inspector
    public List<Inspection> getInspectionsByInspector(int inspectorId) {

        return repo.findAll()
                .stream()
                .filter(i -> i.getInspector() != null
                        && i.getInspector().getId() == inspectorId)
                .toList();
    }

    // Get Inspections By Status
    public List<Inspection> getInspectionsByStatus(String status) {

        return repo.findByInspectionStatusIgnoreCase(status);
    }

    // Pass Inspection
    public Inspection passInspection(int id) {

        Inspection inspection = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Inspection not found with ID : " + id));

        inspection.setInspectionStatus("PASSED");

        return repo.save(inspection);
    }

    // Fail Inspection
    public Inspection failInspection(int id, String remarks) {

        Inspection inspection = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Inspection not found with ID : " + id));

        inspection.setInspectionStatus("FAILED");
        inspection.setInspectionNotes(remarks);

        return repo.save(inspection);
    }

}