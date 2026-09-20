package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.backend.model.Inspection;
import com.example.backend.service.InspectionService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/inspections")
@Tag(name = "Inspection API", description = "Operations related to Food Truck Inspections")
public class InspectionController {

    @Autowired
    private InspectionService service;

    // Create Inspection
    @Operation(summary = "Schedule a new Inspection")
    @PreAuthorize("hasRole('INSPECTOR')")
    @PostMapping
    public ResponseEntity<Inspection> createInspection(
            @RequestBody Inspection inspection) {

        return new ResponseEntity<>(
                service.createInspection(inspection),
                HttpStatus.CREATED);
    }

    // Get All Inspections
    @Operation(summary = "Get all Inspections")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','INSPECTOR')")
    @GetMapping
    public ResponseEntity<List<Inspection>> getAllInspections() {

        return new ResponseEntity<>(
                service.getAllInspections(),
                HttpStatus.OK);
    }

    // Get Inspection By ID
    @Operation(summary = "Get Inspection By ID")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','INSPECTOR')")
    @GetMapping("/{id}")
    public ResponseEntity<Inspection> getInspectionById(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.getInspectionById(id),
                HttpStatus.OK);
    }

    // Update Inspection
    @Operation(summary = "Update Inspection")
    @PreAuthorize("hasRole('INSPECTOR')")
    @PutMapping("/{id}")
    public ResponseEntity<Inspection> updateInspection(
            @PathVariable int id,
            @RequestBody Inspection inspection) {

        return new ResponseEntity<>(
                service.updateInspection(id, inspection),
                HttpStatus.OK);
    }

    // Delete Inspection
    @Operation(summary = "Delete Inspection")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteInspection(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.deleteInspection(id),
                HttpStatus.OK);
    }

    // Get Inspections By Inspector
    @Operation(summary = "Get Inspections By Inspector")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','INSPECTOR')")
    @GetMapping("/inspector/{inspectorId}")
    public ResponseEntity<List<Inspection>> getInspectionsByInspector(
            @PathVariable int inspectorId) {

        return new ResponseEntity<>(
                service.getInspectionsByInspector(inspectorId),
                HttpStatus.OK);
    }

    // Get Inspections By Status
    @Operation(summary = "Get Inspections By Status")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','INSPECTOR')")
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Inspection>> getInspectionsByStatus(
            @PathVariable String status) {

        return new ResponseEntity<>(
                service.getInspectionsByStatus(status),
                HttpStatus.OK);
    }

    // Pass Inspection
    @Operation(summary = "Mark Inspection as Passed")
    @PreAuthorize("hasRole('INSPECTOR')")
    @PutMapping("/{id}/pass")
    public ResponseEntity<Inspection> passInspection(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.passInspection(id),
                HttpStatus.OK);
    }

    // Fail Inspection
    @Operation(summary = "Mark Inspection as Failed")
    @PreAuthorize("hasRole('INSPECTOR')")
    @PutMapping("/{id}/fail")
    public ResponseEntity<Inspection> failInspection(
            @PathVariable int id,
            @RequestParam String remarks) {

        return new ResponseEntity<>(
                service.failInspection(id, remarks),
                HttpStatus.OK);
    }

}