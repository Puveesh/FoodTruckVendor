package com.example.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.model.Application;
import com.example.backend.model.Document;

public interface DocumentRepo extends JpaRepository<Document, Integer> {

    List<Document> findByApplication(Application application);

    List<Document> findByDocumentTypeIgnoreCase(String documentType);

    List<Document> findByVerificationStatusIgnoreCase(String verificationStatus);

}