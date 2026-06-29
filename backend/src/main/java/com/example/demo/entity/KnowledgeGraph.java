package com.example.demo.entity;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.boot.ExitCodeGenerator;

import ch.qos.logback.core.pattern.parser.Node;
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
import jakarta.persistence.Table;

@Entity
@Table(name = "knowledgeGraphs")

public class KnowledgeGraph {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false,length = 200)
    private String title;
    @Column(length = 2000)
    private String description;
    @Column(length = 100)
    private String domain;
    @Column(nullable = false,columnDefinition = "DOUBLE DEFAULT 0.0")
    private Double complexityScore = 0.0;
    @Column(nullable = false,columnDefinition = "BOOLEAN DEFAULT FALSE")
    private Boolean isPublic=false;
    @Column(nullable = false)
    private LocalDateTime createdAt;
    private LocalDateTime updateAt;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id",nullable = false)
    private SystemAccount owner;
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
    public LocalDateTime getUpdateAt() {
        return updateAt;
    }
    public void setUpdateAt(LocalDateTime updateAt) {
        this.updateAt = updateAt;
    }
    public SystemAccount getOwner() {
        return owner;
    }
    public void setOwner(SystemAccount owner) {
        this.owner = owner;
    }
    public List<Node> getNodes() {
        return nodes;
    }
    public void setNodes(List<Node> nodes) {
        this.nodes = nodes;
    }
    public List<Edge> getEdges() {
        return edges;
    }
    public void setEdges(List<Edge> edges) {
        this.edges = edges;
    }
    @OneToMany(mappedBy = "knowledgeGraph",cascade = CascadeType.ALL,orphanRemoval = true)
    private List<Node> nodes;
    @OneToMany(mappedBy = "knowledgeGraph",cascade = CascadeType.ALL,orphanRemoval = true)
    private List<Edge> edges;
    public KnowledgeGraph(Long id, String title, String description, String domain, Double complexityScore,
            Boolean isPublic, LocalDateTime createdAt, LocalDateTime updateAt, SystemAccount owner, List<Node> nodes,
            List<Edge> edges) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.domain = domain;
        this.complexityScore = complexityScore;
        this.isPublic = isPublic;
        this.createdAt = createdAt;
        this.updateAt = updateAt;
        this.owner = owner;
        this.nodes = nodes;
        this.edges = edges;
    }
    public KnowledgeGraph(){
        
    }



}
