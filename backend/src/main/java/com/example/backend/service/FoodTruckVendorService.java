package com.example.backend.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.exception.InvalidOperatingRegionException;
import com.example.backend.model.Application;
import com.example.backend.model.FoodTruckVendor;
import com.example.backend.model.Role;
import com.example.backend.model.User;
import com.example.backend.repository.ApplicationRepo;
import com.example.backend.repository.FoodTruckVendorRepo;
import com.example.backend.repository.UserRepo;

@Service
public class FoodTruckVendorService {

    @Autowired
    private FoodTruckVendorRepo repo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ApplicationRepo applicationRepo;

    // Add Vendor
    public FoodTruckVendor addVendor(FoodTruckVendor vendor) {

        if (vendor == null) {
            throw new IllegalArgumentException("Vendor details cannot be null.");
        }

        validateOperatingRegion(vendor.getOperatingRegion());

        if (vendor.getUser() == null) {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal())) {
                String username = auth.getName();
                User currentUser = userRepo.findByUsername(username).orElse(null);
                if (currentUser != null) {
                    vendor.setUser(currentUser);
                }
            }
        }

        if (vendor.getUser() == null) {
            List<User> allUsers = userRepo.findAll();
            if (!allUsers.isEmpty()) {
                vendor.setUser(allUsers.get(0));
            } else {
                throw new IllegalStateException("User account is required to submit vendor application.");
            }
        }

        FoodTruckVendor savedVendor = repo.save(vendor);
        ensureApplicationExists(savedVendor);
        return savedVendor;
    }

    private void ensureApplicationExists(FoodTruckVendor vendor) {
        if (vendor == null)
            return;
        List<Application> existingApps = applicationRepo.findByVendor(vendor);
        if (existingApps.isEmpty()) {
            Application app = new Application();
            app.setApplicationNumber("APP-2026-" + String.format("%04d", vendor.getId()));
            app.setApplicationDate(LocalDate.now());
            app.setStatus("PENDING");
            app.setRemarks("Application submitted successfully");
            app.setVendor(vendor);
            applicationRepo.save(app);
        }
    }

    // Get All Vendors
    public List<FoodTruckVendor> getAllVendors() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal())) {
            String username = auth.getName();
            User currentUser = userRepo.findByUsername(username).orElse(null);
            if (currentUser != null && currentUser.getRole() == Role.VENDOR) {
                return repo.findByUserId(currentUser.getId());
            }
        }
        return repo.findAll();
    }

    // Get Vendor by ID
    public FoodTruckVendor getVendorById(int id) {

        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Vendor not found with ID: " + id));
    }

    // Update Vendor
    public FoodTruckVendor updateVendor(int id, FoodTruckVendor vendor) {

        FoodTruckVendor existingVendor = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Vendor not found with ID: " + id));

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
                .orElseThrow(() -> new RuntimeException("Vendor not found with ID: " + id));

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