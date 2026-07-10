package com.example.demo.security;

import java.util.Date;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;


@Component
public class JwtUtil {


    // t23: Secret key should be private
    private final String SECRET_KEY = 
            "mindmesh-secret-key-123456789";


    private final long EXPIRATION_TIME = 
            1000 * 60 * 60;



    // Generate JWT Token
    public String generateToken(String username) {


        return Jwts.builder()

                .setSubject(username)

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(
                                System.currentTimeMillis()
                                + EXPIRATION_TIME))

                .signWith(
                        SignatureAlgorithm.HS256,
                        SECRET_KEY)

                .compact();
    }




    // Validate JWT Token
    public boolean validateToken(String token) {


        try {

            Jwts.parser()

                .setSigningKey(SECRET_KEY)

                .parseClaimsJws(token);


            return true;


        } catch(Exception e) {

            return false;
        }
    }





    // Extract Username
    public String extractUsername(String token) {


        Claims claims =
                Jwts.parser()

                .setSigningKey(SECRET_KEY)

                .parseClaimsJws(token)

                .getBody();



        return claims.getSubject();

    }


}