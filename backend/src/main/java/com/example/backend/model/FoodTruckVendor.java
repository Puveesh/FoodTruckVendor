package com.example.backend.model;

import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
//jjwt
@Entity
@Table(name="food_truck_vendor")
@Schema(description = "Food Truck Vendor Details")
public class FoodTruckVendor{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Schema(description = "Vendor Name", example = "HotWheels")
    private String name;

    @Schema(description = "Cuisine Specialties", example = "Chinese")
    private String cuisineSpecialties;

    @Schema(description = "Operating Region", example = "Chennai")
    private String operatingRegion;

    @Schema(description = "Menu Highlights", example = "Chicken Shawarma")
    private String menuHighlights;

    @Schema(description = "Phone Number", example = "9876543210")
    private String phoneNumber;

    @OneToOne
    @Schema(description = "Associated User Account")
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    public FoodTruckVendor() {
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCuisineSpecialties() {
        return cuisineSpecialties;
    }

    public void setCuisineSpecialties(String cuisineSpecialties) {
        this.cuisineSpecialties = cuisineSpecialties;
    }

    public String getOperatingRegion() {
        return operatingRegion;
    }

    public void setOperatingRegion(String operatingRegion) {
        this.operatingRegion = operatingRegion;
    }

    public String getMenuHighlights() {
        return menuHighlights;
    }

    public void setMenuHighlights(String menuHighlights) {
        this.menuHighlights = menuHighlights;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}