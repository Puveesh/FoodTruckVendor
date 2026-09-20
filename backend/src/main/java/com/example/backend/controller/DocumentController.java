package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.backend.model.Document;
import com.example.backend.service.DocumentService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/documents")
@Tag(name = "Document API", description = "Operations related to Application Documents")
public class DocumentController {

    @Autowired
    private DocumentService service;

    // Upload Document
    @Operation(summary = "Upload a Document")
    @PreAuthorize("hasRole('VENDOR')")
    @PostMapping
    public ResponseEntity<Document> uploadDocument(
            @RequestBody Document document) {

        return new ResponseEntity<>(
                service.uploadDocument(document),
                HttpStatus.CREATED);
    }

    // Get All Documents
    @Operation(summary = "Get all Documents")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER')")
    @GetMapping
    public ResponseEntity<List<Document>> getAllDocuments() {

        return new ResponseEntity<>(
                service.getAllDocuments(),
                HttpStatus.OK);
    }

    // Get Document By ID
    @Operation(summary = "Get Document By ID")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN','SUPER_ADMIN','REVIEWER')")
    @GetMapping("/{id}")
    public ResponseEntity<Document> getDocumentById(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.getDocumentById(id),
                HttpStatus.OK);
    }

    // Update Document
    @Operation(summary = "Update Document")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN','SUPER_ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<Document> updateDocument(
            @PathVariable int id,
            @RequestBody Document document) {

        return new ResponseEntity<>(
                service.updateDocument(id, document),
                HttpStatus.OK);
    }

    // Delete Document
    @Operation(summary = "Delete Document")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteDocument(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.deleteDocument(id),
                HttpStatus.OK);
    }

    // Get Documents By Type
    @Operation(summary = "Get Documents By Type")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER')")
    @GetMapping("/type/{documentType}")
    public ResponseEntity<List<Document>> getDocumentsByType(
            @PathVariable String documentType) {

        return new ResponseEntity<>(
                service.getDocumentsByType(documentType),
                HttpStatus.OK);
    }

    // Get Documents By Verification Status
    @Operation(summary = "Get Documents By Verification Status")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','REVIEWER')")
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Document>> getDocumentsByVerificationStatus(
            @PathVariable String status) {

        return new ResponseEntity<>(
                service.getDocumentsByVerificationStatus(status),
                HttpStatus.OK);
    }

    // Verify Document
    @Operation(summary = "Verify Document")
    @PreAuthorize("hasAnyRole('REVIEWER','ADMIN','SUPER_ADMIN')")
    @PutMapping("/{id}/verify")
    public ResponseEntity<Document> verifyDocument(
            @PathVariable int id,
            @RequestParam String status,
            @RequestParam String comments) {

        return new ResponseEntity<>(
                service.verifyDocument(id, status, comments),
                HttpStatus.OK);
    }

}