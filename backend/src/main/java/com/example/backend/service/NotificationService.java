package com.example.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.model.Notification;
import com.example.backend.repository.NotificationRepo;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepo repo;

    // Create Notification
    public Notification createNotification(Notification notification) {

        if (notification == null) {
            throw new IllegalArgumentException("Notification cannot be null.");
        }

        if (notification.getCreatedAt() == null) {
            notification.setCreatedAt(LocalDateTime.now());
        }

        if (notification.getNotificationType() == null
                || notification.getNotificationType().isBlank()) {

            notification.setNotificationType("INFO");
        }

        notification.setRead(false);

        return repo.save(notification);
    }

    // Get All Notifications
    public List<Notification> getAllNotifications() {
        return repo.findAll();
    }

    // Get Notification By ID
    public Notification getNotificationById(int id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Notification not found with ID : " + id));
    }

    // Update Notification
    public Notification updateNotification(int id,
                                           Notification notification) {

        Notification existingNotification = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Notification not found with ID : " + id));

        existingNotification.setTitle(notification.getTitle());
        existingNotification.setMessage(notification.getMessage());
        existingNotification.setNotificationType(notification.getNotificationType());
        existingNotification.setCreatedAt(notification.getCreatedAt());
        existingNotification.setRead(notification.isRead());
        existingNotification.setUser(notification.getUser());

        return repo.save(existingNotification);
    }

    // Delete Notification
    public String deleteNotification(int id) {

        Notification notification = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Notification not found with ID : " + id));

        repo.delete(notification);

        return "Notification deleted successfully.";
    }

    // Get Notifications By User
    public List<Notification> getNotificationsByUser(int userId) {

        return repo.findAll()
                .stream()
                .filter(notification ->
                        notification.getUser() != null &&
                        notification.getUser().getId() == userId)
                .toList();
    }

    // Get Notifications By Type
    public List<Notification> getNotificationsByType(String type) {

        return repo.findByNotificationTypeIgnoreCase(type);
    }

    // Get Read Notifications
    public List<Notification> getReadNotifications() {

        return repo.findByIsRead(true);
    }

    // Get Unread Notifications
    public List<Notification> getUnreadNotifications() {

        return repo.findByIsRead(false);
    }

    // Mark Notification As Read
    public Notification markAsRead(int id) {

        Notification notification = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Notification not found with ID : " + id));

        notification.setRead(true);

        return repo.save(notification);
    }

}