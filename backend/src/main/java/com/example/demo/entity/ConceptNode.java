package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "nodes")
public class Node {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String label;

    private Double xPosition;
    private Double yPosition;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "knowledge_graph_id", nullable = false)
    private KnowledgeGraph knowledgeGraph;

    // Constructors
    public Node() {}

    public Node(String label, Double xPosition, Double yPosition, KnowledgeGraph knowledgeGraph) {
        this.label = label;
        this.xPosition = xPosition;
        this.yPosition = yPosition;
        this.knowledgeGraph = knowledgeGraph;
    }

    // Getters and Setters
    public Long getId() { return id; }

    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }

    public Double getXPosition() { return xPosition; }
    public void setXPosition(Double xPosition) { this.xPosition = xPosition; }

    public Double getYPosition() { return yPosition; }
    public void setYPosition(Double yPosition) { this.yPosition = yPosition; }

    public KnowledgeGraph getKnowledgeGraph() { return knowledgeGraph; }
    public void setKnowledgeGraph(KnowledgeGraph knowledgeGraph) { this.knowledgeGraph = knowledgeGraph; }
}