package com.example.demo.entity;

import java.time.LocalDateTime;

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
    private LocalDateTime timestamp;
    @Column(nullable = false)
    private String details;
    public ActivityLog(Long id, Long graphId, Long userId, String action, LocalDateTime timestamp, String details) {
        Id = id;
        this.graphId = graphId;
        this.userId = userId;
        this.action = action;
        this.timestamp = timestamp;
        this.details = details;
    }
    public ActivityLog(){
        
    }
    

    
}
