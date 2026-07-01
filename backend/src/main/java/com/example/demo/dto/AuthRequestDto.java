package com.example.demo.dto;

public class AuthRequestDto {
    private String username;
    private String password;

    public AuthRequestDto(String username, String password) {
        this.username = username;
        this.password = password;
    }

    public AuthRequestDto(){
        
    }

}
