package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.exception.InvalidOperatingRegionException;
import com.example.backend.model.FoodTruckVendor;
import com.example.backend.service.FoodTruckVendorService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/vendors")
@Tag(name = "Food Truck Vendor API", description = "Operations related to Food Truck Vendors")
public class FoodTruckVendorController {

    @Autowired
    private FoodTruckVendorService service;

    // Add Vendor
    @Operation(summary = "Add a new Food Truck Vendor")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN', 'VENDOR')")
    @PostMapping
    public ResponseEntity<FoodTruckVendor> addVendor(
            @RequestBody FoodTruckVendor vendor) {

        return new ResponseEntity<>(
                service.addVendor(vendor),
                HttpStatus.CREATED);
    }

    // Get All Vendors
    @Operation(summary = "Get all Food Truck Vendors")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','VENDOR')")
    @GetMapping
    public ResponseEntity<List<FoodTruckVendor>> getAllVendors() {

        return new ResponseEntity<>(
                service.getAllVendors(),
                HttpStatus.OK);
    }

    // Get Vendor by ID
    @Operation(summary = "Get Food Truck Vendor by ID")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','VENDOR')")
    @GetMapping("/{id}")
    public ResponseEntity<FoodTruckVendor> getVendorById(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.getVendorById(id),
                HttpStatus.OK);
    }

    // Update Vendor
    @Operation(summary = "Update Food Truck Vendor")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<FoodTruckVendor> updateVendor(
            @PathVariable int id,
            @RequestBody FoodTruckVendor vendor) {

        return new ResponseEntity<>(
                service.updateVendor(id, vendor),
                HttpStatus.OK);
    }

    // Delete Vendor
    @Operation(summary = "Delete Food Truck Vendor")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteVendor(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.deleteVendor(id),
                HttpStatus.OK);
    }

    // Exception Handler
    @ExceptionHandler(InvalidOperatingRegionException.class)
    public ResponseEntity<String> handleInvalidRegion(
            InvalidOperatingRegionException ex) {

        return new ResponseEntity<>(
                ex.getMessage(),
                HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<String> handleIllegalState(
            IllegalStateException ex) {

        return new ResponseEntity<>(
                ex.getMessage(),
                HttpStatus.CONFLICT);
    }

}