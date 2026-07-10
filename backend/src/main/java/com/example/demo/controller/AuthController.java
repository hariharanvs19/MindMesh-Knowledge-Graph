package com.example.demo.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.SystemAccount;
import com.example.demo.entity.SystemAccount.DomainRole;
import com.example.demo.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // GET : Diagnostic Check
    @GetMapping("/ping")
    public ResponseEntity<String> ping() {
        return ResponseEntity.ok("Backend is running successfully.");
    }

    // POST : Register User
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {

        SystemAccount account = authService.register(
                request.getUsername(),
                request.getEmail(),
                request.getPassword(),
                request.getRole());

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Registration Successful");
        response.put("user", account);

        return ResponseEntity.ok(response);
    }

    // POST : Login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        Optional<SystemAccount> account = authService.login(
                request.getUsername(),
                request.getPassword());

        if (account.isPresent()) {

            Map<String, Object> response = new HashMap<>();
            response.put("user", account.get());
            response.put("token", "mock-jwt-token");

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.badRequest().body("Invalid Username or Password");
    }

    // ---------------------------
    // Request DTO for Register
    // ---------------------------
    public static class RegisterRequest {

        private String username;
        private String email;
        private String password;
        private DomainRole role;

        public RegisterRequest() {
        }

        public String getUsername() {
            return username;
        }

        public void setUsername(String username) {
            this.username = username;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }

        public DomainRole getRole() {
            return role;
        }

        public void setRole(DomainRole role) {
            this.role = role;
        }
    }

    // ---------------------------
    // Request DTO for Login
    // ---------------------------
    public static class LoginRequest {

        private String username;
        private String password;

        public LoginRequest() {
        }

        public String getUsername() {
            return username;
        }

        public void setUsername(String username) {
            this.username = username;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }
    }

}