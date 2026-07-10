package com.example.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.model.FoodTruckVendor;

public interface FoodTruckVendorRepo extends JpaRepository<FoodTruckVendor, Integer> {

    List<FoodTruckVendor> findByOperatingRegionIgnoreCase(String operatingRegion);

    List<FoodTruckVendor> findByCuisineSpecialtiesContainingIgnoreCase(String cuisineSpecialties);

    List<FoodTruckVendor> findByNameContainingIgnoreCase(String name);

    Optional<FoodTruckVendor> findByPhoneNumber(String phoneNumber);

    boolean existsByPhoneNumber(String phoneNumber);
}