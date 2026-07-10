package com.example.demo.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "activity_logs")
public class ActivityLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String type;

    @Column(name = "target_title")
    private String targetTitle;

    @Column(name = "owner_id")
    private Long ownerId;

    @Column(name = "timestamp")
    private LocalDateTime timestamp;

    // Default Constructor
    public ActivityLog() {
    }

    // Parameterized Constructor
    public ActivityLog(Long id, String type, String targetTitle,
                       Long ownerId, LocalDateTime timestamp) {
        this.id = id;
        this.type = type;
        this.targetTitle = targetTitle;
        this.ownerId = ownerId;
        this.timestamp = timestamp;
    }

    @PrePersist
    public void onCreate() {
        this.timestamp = LocalDateTime.now();
    }

    // Getter and Setter for id
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    // Getter and Setter for type
    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    // Getter and Setter for targetTitle
    public String getTargetTitle() {
        return targetTitle;
    }

    public void setTargetTitle(String targetTitle) {
        this.targetTitle = targetTitle;
    }

    // Getter and Setter for ownerId
    public Long getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Long ownerId) {
        this.ownerId = ownerId;
    }

    // Getter and Setter for timestamp
    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    @Override
    public String toString() {
        return "ActivityLog{" +
                "id=" + id +
                ", type='" + type + '\'' +
                ", targetTitle='" + targetTitle + '\'' +
                ", ownerId=" + ownerId +
                ", timestamp=" + timestamp +
                '}';
    }
}