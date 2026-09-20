package com.example.backend.configuration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.backend.model.Role;
import com.example.backend.model.User;
import com.example.backend.repository.UserRepo;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (!userRepo.existsByUsername("superadmin")) {
            User superAdmin = new User();
            superAdmin.setUsername("superadmin");
            superAdmin.setEmail("superadmin@foodtruck.com");
            superAdmin.setPassword(passwordEncoder.encode("superadmin123"));
            superAdmin.setRole(Role.SUPER_ADMIN);
            superAdmin.setEnabled(true);
            userRepo.save(superAdmin);
            System.out.println("Default SUPER_ADMIN created (username: superadmin, password: superadmin123)");
        }

        if (!userRepo.existsByUsername("admin01")) {
            User admin = new User();
            admin.setUsername("admin01");
            admin.setEmail("admin01@foodtruck.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            admin.setEnabled(true);
            userRepo.save(admin);
            System.out.println("Default ADMIN created (username: admin01, password: admin123)");
        }
    }
}
