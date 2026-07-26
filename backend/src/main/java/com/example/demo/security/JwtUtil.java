package com.example.demo.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Component
public class JwtUtil {

    private final String secretString =
            "9zA2fX5mK3b7vR9qW4pY8sN1tR6wV2zC5xM7kB4nG9jQ1wX8zF3vL5tN2b6rX9mY";

    private final Key secretKey =
            Keys.hmacShaKeyFor(secretString.getBytes());

    private static final long JWT_VALIDITY =
            1000 * 60 * 60 * 10;

    // ---------------- Extract Username ----------------

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    // ---------------- Extract Expiration ----------------

    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    // ---------------- Generic Claim ----------------

    public <T> T extractClaim(
            String token,
            Function<Claims, T> claimsResolver) {

        Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    // ---------------- All Claims ----------------

    private Claims extractAllClaims(String token) {

        return Jwts.parserBuilder()
                .setSigningKey(secretKey)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    // ---------------- Expired ----------------

    private Boolean isTokenExpired(String token) {

        return extractExpiration(token).before(new Date());
    }

    // =====================================================
    // Required by test cases
    // =====================================================

    public String generateToken(UserDetails userDetails) {

        return createToken(
                new HashMap<>(),
                userDetails.getUsername());
    }

    public String generateToken(String username) {

        return createToken(
                new HashMap<>(),
                username);
    }

    public String generateToken(
            String username,
            String role) {

        Map<String, Object> claims = new HashMap<>();
        claims.put("role", role);

        return createToken(claims, username);
    }

    // ---------------- Create Token ----------------

    private String createToken(
            Map<String, Object> claims,
            String subject) {

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(new Date())
                .setExpiration(
                        new Date(System.currentTimeMillis() + JWT_VALIDITY))
                .signWith(secretKey, SignatureAlgorithm.HS256)
                .compact();
    }

    // =====================================================
    // Extract Role
    // =====================================================

    public String extractRole(String token) {
        Claims claims = extractAllClaims(token);
        Object role = claims.get("role");
        return role != null ? role.toString() : null;
    }

    // =====================================================
    // Validation
    // =====================================================

    public Boolean validateToken(
            String token,
            UserDetails userDetails) {

        String username = extractUsername(token);

        return username.equals(userDetails.getUsername())
                && !isTokenExpired(token);
    }

    public Boolean validateToken(
            String token,
            String username) {

        return extractUsername(token).equals(username)
                && !isTokenExpired(token);
    }
}