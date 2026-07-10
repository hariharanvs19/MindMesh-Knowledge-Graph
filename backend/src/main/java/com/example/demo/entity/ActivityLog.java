package com.example.demo.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "activity_logs")
public class ActivityLog {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @Column(nullable = false)
    private String type;


    @Column(nullable = false)
    private String targetTitle;


    @Column(nullable = false)
    private Long ownerId;


    @Column(nullable = false)
    private LocalDateTime timestamp;



    public ActivityLog() {
    }



    @PrePersist
    public void onCreate() {
        this.timestamp = LocalDateTime.now();
    }



    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public String getType() {
        return type;
    }


    public void setType(String type) {
        this.type = type;
    }


    public String getTargetTitle() {
        return targetTitle;
    }


    public void setTargetTitle(String targetTitle) {
        this.targetTitle = targetTitle;
    }


    public Long getOwnerId() {
        return ownerId;
    }


    public void setOwnerId(Long ownerId) {
        this.ownerId = ownerId;
    }


    public LocalDateTime getTimestamp() {
        return timestamp;
    }


    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}