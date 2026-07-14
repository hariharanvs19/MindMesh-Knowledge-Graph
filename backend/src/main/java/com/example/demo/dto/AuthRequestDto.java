package com.example.demo.dto;

public class AuthRequestDto {
    private String username;
    private String password;

    // Default Constructor
    public AuthRequestDto() {
    }

    // All-Args Constructor
    public AuthRequestDto(String username, String password) {
        this.username = username;
        this.password = password;
    }

    // Getters and Setters
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
