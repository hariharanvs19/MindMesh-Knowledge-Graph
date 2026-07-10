package com.example.demo.security;

import org.springframework.stereotype.Component;

import com.example.demo.entity.SystemAccount;

@Component
public class JwtUtil {

    // Generate Mock JWT Token
    public String generateToken(SystemAccount account) {

        return "mock-jwt-token-"
                + account.getId()
                + "-"
                + account.getUsername()
                + "-"
                + account.getDomainRole().name();
    }

    // Validate Mock Token
    public boolean validateToken(String token) {

        return token != null
                && token.startsWith("mock-jwt-token");
    }

    // Extract Username
    public String extractUsername(String token) {

        if (!validateToken(token)) {
            return null;
        }

        String[] values = token.split("-");

        if (values.length >= 5) {
            return values[4];
        }

        return null;
    }

    // Extract Role
    public String extractRole(String token) {

        if (!validateToken(token)) {
            return null;
        }

        String[] values = token.split("-");

        return values[values.length - 1];
    }

}