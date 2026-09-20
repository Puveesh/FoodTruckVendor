package com.example.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.model.Notification;
import com.example.backend.model.User;

public interface NotificationRepo extends JpaRepository<Notification, Integer> {

    List<Notification> findByUser(User user);

    List<Notification> findByIsRead(boolean isRead);

    List<Notification> findByNotificationTypeIgnoreCase(String notificationType);

}