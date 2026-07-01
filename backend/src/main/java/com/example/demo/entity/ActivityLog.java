package com.example.demo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class ActivityLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Id;
    @Column(nullable=false)
    private Long graphId;
    @Column(nullable = false)
    private Long userId;
    @Column(nullable = false)
    private String action;
    @Column(nullable = false)
    
    

    
}
