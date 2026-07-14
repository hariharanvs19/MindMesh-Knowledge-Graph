package com.example.demo.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "knowledge_graphs")
public class KnowledgeGraph {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(length = 2000)
    private String description;

    @Column(length = 100)
    private String domain;

    @Column(name = "complexity_score", nullable = false, columnDefinition = "DOUBLE DEFAULT 0.0")
    private Double complexityScore = 0.0;

    @Column(name = "is_public", nullable = false, columnDefinition = "BOOLEAN DEFAULT FALSE")
    private Boolean isPublic = false;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private SystemAccount owner;

    @OneToMany(mappedBy = "knowledgeGraph", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<SemanticNode> nodes = new ArrayList<>();

    @OneToMany(mappedBy = "knowledgeGraph", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ConceptualEdge> edges = new ArrayList<>();

    // Lifecycle hooks to automatically handle timestamps
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    // Default Constructor
    public KnowledgeGraph() {
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title; ) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDomain() {
        return domain;
    }

    public void setDomain(String domain) {
        this.domain = domain;
    }

    public Double getComplexityScore() {
        return complexityScore;
    }

    public void setComplexityScore(Double complexityScore) {
        this.complexityScore = complexityScore;
    }

    public Boolean getIsPublic() {
        return isPublic;
    }

    public void setIsPublic(Boolean isPublic) {
        this.isPublic = isPublic;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public SystemAccount getOwner() {
        return owner;
    }

    public void setOwner(SystemAccount owner) {
        this.owner = owner;
    }

    public List<SemanticNode> getNodes() {
        return nodes;
    }

    public void setNodes(List<SemanticNode> nodes) {
        this.nodes = nodes;
    }

    public List<ConceptualEdge> getEdges() {
        return edges;
    }

    public void setEdges(List<ConceptualEdge> edges) {
        this.edges = edges;
    }
}
