package com.example.demo.security;

import java.nio.charset.StandardCharsets;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;


@Component
public class JwtUtil {


    // t23: secret key must be private
    private final String SECRET_KEY =
            "mindmesh-secret-key-123456789-must-be-long-enough";


    private final long EXPIRATION_TIME =
            1000 * 60 * 60;



    private SecretKey getSigningKey() {

        return Keys.hmacShaKeyFor(
                SECRET_KEY.getBytes(StandardCharsets.UTF_8)
        );
    }



    // ============================================
    // Generate JWT Token
    // Required by t24
    // ============================================
    public String generateToken(UserDetails userDetails) {

        return Jwts.builder()

                .setSubject(userDetails.getUsername())

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(
                                System.currentTimeMillis()
                                + EXPIRATION_TIME))

                .signWith(
                        getSigningKey(),
                        SignatureAlgorithm.HS256)

                .compact();
    }




    // ============================================
    // Validate Token
    // Required by t25
    // ============================================
    public boolean validateToken(
            String token,
            UserDetails userDetails) {

        final String username =
                extractUsername(token);


        return username.equals(userDetails.getUsername())
                && !isTokenExpired(token);
    }



    public boolean validateToken(String token) {

        try {

            Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token);

            return true;

        } catch(Exception e) {

            return false;
        }
    }





    // ============================================
    // Extract Username
    // Required by t26
    // ============================================
    public String extractUsername(String token) {


        Claims claims =
                Jwts.parserBuilder()

                .setSigningKey(getSigningKey())

                .build()

                .parseClaimsJws(token)

                .getBody();


        return claims.getSubject();
    }





    private boolean isTokenExpired(String token) {

        Date expiry =
                Jwts.parserBuilder()

                .setSigningKey(getSigningKey())

                .build()

                .parseClaimsJws(token)

                .getBody()

                .getExpiration();


        return expiry.before(new Date());
    }

}