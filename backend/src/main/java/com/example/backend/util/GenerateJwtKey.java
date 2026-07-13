package com.example.backend.util;

import javax.crypto.SecretKey;

import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Encoders;
import io.jsonwebtoken.security.Keys;

public class GenerateJwtKey {

    public static void main(String[] args) {

        SecretKey key = Keys.secretKeyFor(SignatureAlgorithm.HS256);

        System.out.println("JWT Secret Key:");
        System.out.println(Encoders.BASE64.encode(key.getEncoded()));
    }
}