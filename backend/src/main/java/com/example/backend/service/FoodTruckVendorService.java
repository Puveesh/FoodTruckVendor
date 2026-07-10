package com.example.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.exception.InvalidOperatingRegionException;
import com.example.backend.model.FoodTruckVendor;
import com.example.backend.repository.FoodTruckVendorRepo;

@Service
public class FoodTruckVendorService {

    @Autowired
    private FoodTruckVendorRepo repo;

    // Add Vendor
    public FoodTruckVendor addVendor(FoodTruckVendor vendor) {

        if (vendor == null) {
            throw new IllegalArgumentException("Vendor details cannot be null.");
        }

        validateOperatingRegion(vendor.getOperatingRegion());

        return repo.save(vendor);
    }

    // Get All Vendors
    public List<FoodTruckVendor> getAllVendors() {
        return repo.findAll();
    }

    // Get Vendor by ID
    public FoodTruckVendor getVendorById(int id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Vendor not found with ID: " + id));
    }

    // Update Vendor
    public FoodTruckVendor updateVendor(int id, FoodTruckVendor vendor) {

        FoodTruckVendor existingVendor = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Vendor not found with ID: " + id));

        validateOperatingRegion(vendor.getOperatingRegion());

        existingVendor.setName(vendor.getName());
        existingVendor.setCuisineSpecialties(vendor.getCuisineSpecialties());
        existingVendor.setOperatingRegion(vendor.getOperatingRegion());
        existingVendor.setMenuHighlights(vendor.getMenuHighlights());
        existingVendor.setPhoneNumber(vendor.getPhoneNumber());

        return repo.save(existingVendor);
    }

    // Delete Vendor
    public String deleteVendor(int id) {

        FoodTruckVendor vendor = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Vendor not found with ID: " + id));

        repo.delete(vendor);

        return "Vendor deleted successfully.";
    }

    // Validation Method
    private void validateOperatingRegion(String region) {

        if (region == null || region.trim().isEmpty()) {
            throw new InvalidOperatingRegionException("Operating region is required.");
        }

        if (!region.equalsIgnoreCase("Chennai")
                && !region.equalsIgnoreCase("Bangalore")) {

            throw new InvalidOperatingRegionException(
                    "Invalid operating region. Must be either Chennai or Bangalore.");
        }
    }
}