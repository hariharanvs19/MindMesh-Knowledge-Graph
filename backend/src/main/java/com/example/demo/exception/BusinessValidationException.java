package com.example.demo.exception;

public class BusinessValidationException extends RuntimeException {

    public BusinessValidationException() {
        super();
    }

    public BusinessValidationException(String message) {
        super(message);
    }

}