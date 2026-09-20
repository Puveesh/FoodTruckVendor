package com.example.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.model.Application;
import com.example.backend.model.Inspection;
import com.example.backend.model.User;

public interface InspectionRepo extends JpaRepository<Inspection, Integer> {

    Inspection findByApplication(Application application);

    List<Inspection> findByInspector(User inspector);

    List<Inspection> findByInspectionStatusIgnoreCase(String inspectionStatus);

}