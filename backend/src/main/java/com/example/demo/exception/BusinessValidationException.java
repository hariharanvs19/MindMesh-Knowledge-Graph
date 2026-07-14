package com.example.demo.exception;

/**
 * Custom exception representing business validation or constraint conflict errors.
 */
public class BusinessValidationException extends RuntimeException {
    
    public BusinessValidationException(String message) {
        super(message);
    }
}
