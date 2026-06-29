package com.example.demo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "edges")
public class Edge {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private Long sourceNodeId;
    @Column(nullable = false)
    private Long targetNodeId;
    @Column(nullable = false)
    private String relationshipType;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "knowledge_graph_id",nullable = false)
    private KnowledgeGraph knowledgeGraph;
    public Edge(Long id, Long sourceNodeId, Long targetNodeId, String relationshipType, KnowledgeGraph knowledgeGraph) {
        this.id = id;
        this.sourceNodeId = sourceNodeId;
        this.targetNodeId = targetNodeId;
        this.relationshipType = relationshipType;
        this.knowledgeGraph = knowledgeGraph;
    }
    public Edge(){
        
    }

    
}
