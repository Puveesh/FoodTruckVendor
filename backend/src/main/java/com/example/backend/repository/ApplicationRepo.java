package com.example.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.model.Application;
import com.example.backend.model.FoodTruckVendor;
import com.example.backend.model.User;

public interface ApplicationRepo extends JpaRepository<Application, Integer> {

    List<Application> findByVendor(FoodTruckVendor vendor);

    List<Application> findByStatusIgnoreCase(String status);

    List<Application> findByReviewer(User reviewer);

    List<Application> findByInspector(User inspector);

    List<Application> findByAdmin(User admin);

    boolean existsByApplicationNumber(String applicationNumber);

}