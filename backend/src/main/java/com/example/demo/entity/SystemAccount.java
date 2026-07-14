// package com.example.demo.entity;

// import com.fasterxml.jackson.annotation.JsonIgnore;
// import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
// import jakarta.persistence.*;
// import java.time.LocalDateTime;

// @Entity
// @Table(name = "accounts")
// @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
// public class SystemAccount {

//     public enum DomainRole {
//         KNOWLEDGE_ARCHITECT,
//         RESEARCH_STRATEGIST,
//         VIEW_ANALYST
//     }

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(nullable = false, unique = true, length = 50)
//     private String username;

//     @Column(nullable = false, unique = true, length = 100)
//     private String email;

//     @JsonIgnore
//     @Column(name = "password_hash", nullable = false)
//     private String passwordHash;

//     @Enumerated(EnumType.STRING)
//     @Column(name = "domain_role", nullable = false)
//     private DomainRole domainRole;

//     @Column(name = "created_at")
//     private LocalDateTime createdAt;

//     @PrePersist
//     protected void onCreate() {
//         this.createdAt = LocalDateTime.now();
//     }

//     // Default Constructor
//     public SystemAccount() {
//     }

//     // All-Args Constructor
//     public SystemAccount(Long id, String username, String email, String passwordHash, DomainRole domainRole, LocalDateTime createdAt) {
//         this.id = id;
//         this.username = username;
//         this.email = email;
//         this.passwordHash = passwordHash;
//         this.domainRole = domainRole;
//         this.createdAt = createdAt;
//     }

//     // Getters and Setters
//     public Long getId() { return id; }
//     public void setId(Long id) { this.id = id; }

//     public String getUsername() { return username; }
//     public void setUsername(String username) { this.username = username; }

//     public String getEmail() { return email; }
//     public void setEmail(String email) { this.email = email; }

//     public String getPasswordHash() { return passwordHash; }
//     public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

//     public DomainRole getDomainRole() { return domainRole; }
//     public void setDomainRole(DomainRole domainRole) { this.domainRole = domainRole; }

//     public LocalDateTime getCreatedAt() { return createdAt; }
//     public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

//     @Override
//     public String toString() {
//         return "SystemAccount{" +
//                 "id=" + id +
//                 ", username='" + username + '\'' +
//                 ", email='" + email + '\'' +
//                 ", domainRole=" + domainRole +
//                 ", createdAt=" + createdAt +
//                 '}';
//     }
// }


// package com.example.demo.entity;

// import com.fasterxml.jackson.annotation.JsonIgnore;
// import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
// import jakarta.persistence.*;
// import jakarta.validation.constraints.NotBlank;
// import jakarta.validation.constraints.Size;
// import java.time.LocalDateTime;

// @Entity
// @Table(name = "accounts")
// @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
// public class SystemAccount {

//     public enum DomainRole {
//         KNOWLEDGE_ARCHITECT,
//         RESEARCH_STRATEGIST,
//         VIEW_ANALYST
//     }

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @NotBlank
//     @Size(min = 3, max = 50)
//     @Column(nullable = false, unique = true, length = 50)
//     private String username;

//     @NotBlank
//     @Size(max = 100)
//     @Column(nullable = false, unique = true, length = 100)
//     private String email;

//     @JsonIgnore
//     @Column(name = "password_hash", nullable = false)
//     private String passwordHash;

//     @Enumerated(EnumType.STRING)
//     @Column(name = "domain_role", nullable = false)
//     private DomainRole domainRole;

//     @Column(name = "created_at")
//     private LocalDateTime createdAt;

//     @PrePersist
//     protected void onCreate() {
//         this.createdAt = LocalDateTime.now();
//     }

//     public SystemAccount() {}

//     public SystemAccount(Long id, String username, String email, String passwordHash, DomainRole domainRole, LocalDateTime createdAt) {
//         this.id = id;
//         this.username = username;
//         this.email = email;
//         this.passwordHash = passwordHash;
//         this.domainRole = domainRole;
//         this.createdAt = createdAt;
//     }

//     public Long getId() { return id; }
//     public void setId(Long id) { this.id = id; }

//     public String getUsername() { return username; }
//     public void setUsername(String username) { this.username = username; }

//     public String getEmail() { return email; }
//     public void setEmail(String email) { this.email = email; }

//     public String getPasswordHash() { return passwordHash; }
//     public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

//     public DomainRole getDomainRole() { return domainRole; }
//     public void setDomainRole(DomainRole domainRole) { this.domainRole = domainRole; }

//     public LocalDateTime getCreatedAt() { return createdAt; }
//     public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
// }


// package com.example.demo.entity;

// import com.fasterxml.jackson.annotation.JsonIgnore;
// import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
// import jakarta.persistence.*;
// import jakarta.validation.constraints.NotNull;
// import jakarta.validation.constraints.Size;
// import java.time.LocalDateTime;

// @Entity
// @Table(name = "accounts")
// @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
// public class SystemAccount {

//     public enum DomainRole {
//         KNOWLEDGE_ARCHITECT,
//         RESEARCH_STRATEGIST,
//         VIEW_ANALYST
//     }

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @NotNull
//     @Size(min = 3, max = 50)
//     @Column(nullable = false, unique = true, length = 50)
//     private String username;

//     @NotNull
//     @Size(max = 100)
//     @Column(nullable = false, unique = true, length = 100)
//     private String email;

//     @JsonIgnore
//     @Column(name = "password_hash", nullable = false)
//     private String passwordHash;

//     @Enumerated(EnumType.STRING)
//     @Column(name = "domain_role", nullable = false)
//     private DomainRole domainRole;

//     @Column(name = "created_at")
//     private LocalDateTime createdAt;

//     @PrePersist
//     protected void onCreate() {
//         this.createdAt = LocalDateTime.now();
//     }

//     public SystemAccount() {}

//     public SystemAccount(Long id, String username, String email, String passwordHash, DomainRole domainRole, LocalDateTime createdAt) {
//         this.id = id;
//         this.username = username;
//         this.email = email;
//         this.passwordHash = passwordHash;
//         this.domainRole = domainRole;
//         this.createdAt = createdAt;
//     }

//     public Long getId() { return id; }
//     public void setId(Long id) { this.id = id; }

//     public String getUsername() { return username; }
//     public void setUsername(String username) { this.username = username; }

//     public String getEmail() { return email; }
//     public void setEmail(String email) { this.email = email; }

//     public String getPasswordHash() { return passwordHash; }
//     public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

//     public DomainRole getDomainRole() { return domainRole; }
//     public void setDomainRole(DomainRole domainRole) { this.domainRole = domainRole; }

//     public LocalDateTime getCreatedAt() { return createdAt; }
//     public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
// }


package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

@Entity
@Table(name = "accounts")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class SystemAccount {

    public enum DomainRole {
        KNOWLEDGE_ARCHITECT,
        RESEARCH_STRATEGIST,
        VIEW_ANALYST
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(min = 3, max = 50)
    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @NotBlank
    @Size(max = 100)
    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @JsonIgnore
    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(name = "domain_role", nullable = false)
    private DomainRole domainRole;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public SystemAccount() {}

    public SystemAccount(Long id, String username, String email, String passwordHash, DomainRole domainRole, LocalDateTime createdAt) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.passwordHash = passwordHash;
        this.domainRole = domainRole;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public DomainRole getDomainRole() { return domainRole; }
    public void setDomainRole(DomainRole domainRole) { this.domainRole = domainRole; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
