package com.example.backend.exception;

public class InvalidOperatingRegionException extends RuntimeException {

    public InvalidOperatingRegionException(String message) {
        super(message);
    }
}