package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "knowledge_graphs")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class KnowledgeGraph {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, length = 100)
    private String domain;

    @Column(length = 2000)
    private String description;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private SystemAccount owner;

    @Column(nullable = false)
    private Boolean isPublic = false;

    @Column(nullable = false)
    private Double complexityScore = 0.0;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column
    private LocalDateTime updateAt;

    @OneToMany(mappedBy = "graph", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ConceptNode> nodes;

    @OneToMany(mappedBy = "graph", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<SemanticEdge> edges;

    @PrePersist
    public void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }

    public KnowledgeGraph() {
    }

    public KnowledgeGraph(
            Long id,
            String title,
            String domain,
            String description,
            SystemAccount owner,
            Boolean isPublic,
            Double complexityScore,
            LocalDateTime createdAt,
            LocalDateTime updateAt,
            List<ConceptNode> nodes,
            List<SemanticEdge> edges) {

        this.id = id;
        this.title = title;
        this.domain = domain;
        this.description = description;
        this.owner = owner;
        this.isPublic = isPublic;
        this.complexityScore = complexityScore;
        this.createdAt = createdAt;
        this.updateAt = updateAt;
        this.nodes = nodes;
        this.edges = edges;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDomain() {
        return domain;
    }

    public void setDomain(String domain) {
        this.domain = domain;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public SystemAccount getOwner() {
        return owner;
    }

    public void setOwner(SystemAccount owner) {
        this.owner = owner;
    }

    public Boolean getIsPublic() {
        return isPublic;
    }

    public void setIsPublic(Boolean isPublic) {
        this.isPublic = isPublic;
    }

    public Double getComplexityScore() {
        return complexityScore;
    }

    public void setComplexityScore(Double complexityScore) {
        this.complexityScore = complexityScore;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdateAt() {
        return updateAt;
    }

    public void setUpdateAt(LocalDateTime updateAt) {
        this.updateAt = updateAt;
    }

    public List<ConceptNode> getNodes() {
        return nodes;
    }

    public void setNodes(List<ConceptNode> nodes) {
        this.nodes = nodes;
    }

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
                ", domain='" + domain + '\'' +
                ", description='" + description + '\'' +
                ", isPublic=" + isPublic +
                ", complexityScore=" + complexityScore +
                ", createdAt=" + createdAt +
                ", updateAt=" + updateAt +
                '}';
    }
}