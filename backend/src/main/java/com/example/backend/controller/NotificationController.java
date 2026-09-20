package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.backend.model.Notification;
import com.example.backend.service.NotificationService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/notifications")
@Tag(name = "Notification API", description = "Operations related to User Notifications")
public class NotificationController {

    @Autowired
    private NotificationService service;

    // Create Notification
    @Operation(summary = "Create Notification")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @PostMapping
    public ResponseEntity<Notification> createNotification(
            @RequestBody Notification notification) {

        return new ResponseEntity<>(
                service.createNotification(notification),
                HttpStatus.CREATED);
    }

    // Get All Notifications
    @Operation(summary = "Get All Notifications")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @GetMapping
    public ResponseEntity<List<Notification>> getAllNotifications() {

        return new ResponseEntity<>(
                service.getAllNotifications(),
                HttpStatus.OK);
    }

    // Get Notification By ID
    @Operation(summary = "Get Notification By ID")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','VENDOR','REVIEWER','INSPECTOR')")
    @GetMapping("/{id}")
    public ResponseEntity<Notification> getNotificationById(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.getNotificationById(id),
                HttpStatus.OK);
    }

    // Update Notification
    @Operation(summary = "Update Notification")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<Notification> updateNotification(
            @PathVariable int id,
            @RequestBody Notification notification) {

        return new ResponseEntity<>(
                service.updateNotification(id, notification),
                HttpStatus.OK);
    }

    // Delete Notification
    @Operation(summary = "Delete Notification")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteNotification(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.deleteNotification(id),
                HttpStatus.OK);
    }

    // Get Notifications By User
    @Operation(summary = "Get Notifications By User")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','VENDOR','REVIEWER','INSPECTOR')")
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Notification>> getNotificationsByUser(
            @PathVariable int userId) {

        return new ResponseEntity<>(
                service.getNotificationsByUser(userId),
                HttpStatus.OK);
    }

    // Get Notifications By Type
    @Operation(summary = "Get Notifications By Type")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @GetMapping("/type/{type}")
    public ResponseEntity<List<Notification>> getNotificationsByType(
            @PathVariable String type) {

        return new ResponseEntity<>(
                service.getNotificationsByType(type),
                HttpStatus.OK);
    }

    // Get Read Notifications
    @Operation(summary = "Get Read Notifications")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @GetMapping("/read")
    public ResponseEntity<List<Notification>> getReadNotifications() {

        return new ResponseEntity<>(
                service.getReadNotifications(),
                HttpStatus.OK);
    }

    // Get Unread Notifications
    @Operation(summary = "Get Unread Notifications")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    @GetMapping("/unread")
    public ResponseEntity<List<Notification>> getUnreadNotifications() {

        return new ResponseEntity<>(
                service.getUnreadNotifications(),
                HttpStatus.OK);
    }

    // Mark Notification As Read
    @Operation(summary = "Mark Notification As Read")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN','VENDOR','REVIEWER','INSPECTOR')")
    @PutMapping("/{id}/read")
    public ResponseEntity<Notification> markAsRead(
            @PathVariable int id) {

        return new ResponseEntity<>(
                service.markAsRead(id),
                HttpStatus.OK);
    }

}