package com.example.demo.exception;

/**
 * Custom exception representing entity or domain not found scenarios.
 */
public class ResourceNotFoundException extends RuntimeException {
    
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
