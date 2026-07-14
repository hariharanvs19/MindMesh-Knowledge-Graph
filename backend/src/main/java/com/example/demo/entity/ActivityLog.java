package com.example.demo.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "activity_logs")
public class ActivityLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String type; // e.g., "CREATE", "UPDATE", "DELETE"

    @Column(name = "target_title")
    private String targetTitle;

    @Column(name = "owner_id")
    private Long ownerId;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    @PrePersist
    protected void onCreate() {
        this.timestamp = LocalDateTime.now();
    }

    // Default Constructor
    public ActivityLog() {
    }

    // All-Args Constructor
    public ActivityLog(Long id, String type, String targetTitle, Long ownerId, LocalDateTime timestamp) {
        this.id = id;
        this.type = type;
        this.targetTitle = targetTitle;
        this.ownerId = ownerId;
        this.timestamp = timestamp;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getTargetTitle() { return targetTitle; }
    public void setTargetTitle(String targetTitle) { this.targetTitle = targetTitle; }

    public Long getOwnerId() { return ownerId; }
    public void setOwnerId(Long ownerId) { this.ownerId = ownerId; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }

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
