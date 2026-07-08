package com.example.demo.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "activity_logs")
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
    public Long getId() {
        return Id;
    }
    public void setId(Long id) {
        Id = id;
    }
    public Long getGraphId() {
        return graphId;
    }
    public void setGraphId(Long graphId) {
        this.graphId = graphId;
    }
    public Long getUserId() {
        return userId;
    }
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    public String getAction() {
        return action;
    }
    public void setAction(String action) {
        this.action = action;
    }
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    public String getDetails() {
        return details;
    }
    public void setDetails(String details) {
        this.details = details;
    }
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
