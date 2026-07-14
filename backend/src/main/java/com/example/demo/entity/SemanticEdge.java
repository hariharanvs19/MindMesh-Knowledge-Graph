package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "semantic_edges")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class SemanticEdge {

    public enum RelationshipType {
        DEPENDS_ON,
        RELATES_TO,
        CONTRADICTS,
        SUPPORTS
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "graph_id", nullable = false)
    private KnowledgeGraph graph;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "source_node_id", nullable = false)
    private ConceptNode sourceNode;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "target_node_id", nullable = false)
    private ConceptNode targetNode;

    @Enumerated(EnumType.STRING)
    @Column(name = "relationship_type", nullable = false)
    private RelationshipType relationshipType;

    @Column(name = "connection_strength")
    private Integer connectionStrength;

    // Default Constructor
    public SemanticEdge() {
    }

    // All-Args Constructor
    public SemanticEdge(Long id, KnowledgeGraph graph, ConceptNode sourceNode, ConceptNode targetNode, RelationshipType relationshipType, Integer connectionStrength) {
        this.id = id;
        this.graph = graph;
        this.sourceNode = sourceNode;
        this.targetNode = targetNode;
        this.relationshipType = relationshipType;
        this.connectionStrength = connectionStrength;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public KnowledgeGraph getGraph() { return graph; }
    public void setGraph(KnowledgeGraph graph) { this.graph = graph; }

    public ConceptNode getSourceNode() { return sourceNode; }
    public void setSourceNode(ConceptNode sourceNode) { this.sourceNode = sourceNode; }

    public ConceptNode getTargetNode() { return targetNode; }
    public void setTargetNode(ConceptNode targetNode) { this.targetNode = targetNode; }

    public RelationshipType getRelationshipType() { return relationshipType; }
    public void setRelationshipType(RelationshipType relationshipType) { this.relationshipType = relationshipType; }

    public Integer getConnectionStrength() { return connectionStrength; }
    public void setConnectionStrength(Integer connectionStrength) { this.connectionStrength = connectionStrength; }

    @Override
    public String toString() {
        return "SemanticEdge{" +
                "id=" + id +
                ", relationshipType=" + relationshipType +
                ", connectionStrength=" + connectionStrength +
                '}';
    }
}
