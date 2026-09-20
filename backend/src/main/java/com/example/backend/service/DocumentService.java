package com.example.backend.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.model.Document;
import com.example.backend.repository.DocumentRepo;

@Service
public class DocumentService {

    @Autowired
    private DocumentRepo repo;

    // Upload Document
    public Document uploadDocument(Document document) {

        if (document == null) {
            throw new IllegalArgumentException("Document cannot be null.");
        }

        if (document.getUploadDate() == null) {
            document.setUploadDate(LocalDate.now());
        }

        if (document.getVerificationStatus() == null
                || document.getVerificationStatus().isBlank()) {

            document.setVerificationStatus("PENDING");
        }

        if (document.getReviewerComments() == null) {
            document.setReviewerComments("Waiting for verification.");
        }

        return repo.save(document);
    }

    // Get All Documents
    public List<Document> getAllDocuments() {
        return repo.findAll();
    }

    // Get Document By ID
    public Document getDocumentById(int id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Document not found with ID : " + id));
    }

    // Update Document
    public Document updateDocument(int id, Document document) {

        Document existingDocument = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Document not found with ID : " + id));

        existingDocument.setDocumentType(document.getDocumentType());
        existingDocument.setFileName(document.getFileName());
        existingDocument.setFilePath(document.getFilePath());
        existingDocument.setUploadDate(document.getUploadDate());
        existingDocument.setVerificationStatus(document.getVerificationStatus());
        existingDocument.setReviewerComments(document.getReviewerComments());
        existingDocument.setApplication(document.getApplication());

        return repo.save(existingDocument);
    }

    // Delete Document
    public String deleteDocument(int id) {

        Document document = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Document not found with ID : " + id));

        repo.delete(document);

        return "Document deleted successfully.";
    }

    // Get Documents By Type
    public List<Document> getDocumentsByType(String documentType) {

        return repo.findByDocumentTypeIgnoreCase(documentType);
    }

    // Get Documents By Verification Status
    public List<Document> getDocumentsByVerificationStatus(String status) {

        return repo.findByVerificationStatusIgnoreCase(status);
    }

    // Verify Document
    public Document verifyDocument(int id,
                                   String status,
                                   String comments) {

        Document document = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Document not found with ID : " + id));

        document.setVerificationStatus(status);
        document.setReviewerComments(comments);

        return repo.save(document);
    }

}