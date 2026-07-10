package com.example.demo.entity;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "knowledge_graphs")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class KnowledgeGraph {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 100)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private SystemAccount owner;

    @Column(name = "is_public")
    private Boolean isPublic = false;

    @Column(name = "complexity_score")
    private Double complexityScore = 0.0;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "graph", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ConceptNode> nodes;

    @OneToMany(mappedBy = "graph", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<SemanticEdge> edges;

    // Default Constructor
    public KnowledgeGraph() {
    }

    // Parameterized Constructor
    public KnowledgeGraph(Long id, String title, String description,
                          SystemAccount owner, Boolean isPublic,
                          Double complexityScore, LocalDateTime createdAt,
                          List<ConceptNode> nodes,
                          List<SemanticEdge> edges) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.owner = owner;
        this.isPublic = isPublic;
        this.complexityScore = complexityScore;
        this.createdAt = createdAt;
        this.nodes = nodes;
        this.edges = edges;
    }

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // Getter and Setter for id
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    // Getter and Setter for title
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    // Getter and Setter for description
    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    // Getter and Setter for owner
    public SystemAccount getOwner() {
        return owner;
    }

    public void setOwner(SystemAccount owner) {
        this.owner = owner;
    }

    // Getter and Setter for isPublic
    public Boolean getIsPublic() {
        return isPublic;
    }

    public void setIsPublic(Boolean isPublic) {
        this.isPublic = isPublic;
    }

    // Getter and Setter for complexityScore
    public Double getComplexityScore() {
        return complexityScore;
    }

    public void setComplexityScore(Double complexityScore) {
        this.complexityScore = complexityScore;
    }

    // Getter and Setter for createdAt
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    // Getter and Setter for nodes
    public List<ConceptNode> getNodes() {
        return nodes;
    }

    public void setNodes(List<ConceptNode> nodes) {
        this.nodes = nodes;
    }

    // Getter and Setter for edges
    public List<SemanticEdge> getEdges() {
        return edges;
    }

    public void setEdges(List<SemanticEdge> edges) {
        this.edges = edges;
    }

    @Override
    public String toString() {
        return "KnowledgeGraph{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", description='" + description + '\'' +
                ", isPublic=" + isPublic +
                ", complexityScore=" + complexityScore +
                ", createdAt=" + createdAt +
                '}';
    }
}