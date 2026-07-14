package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "concept_nodes")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class ConceptNode {

    public enum ContentType {
        TEXT,
        IMAGE,
        URL
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "graph_id", nullable = false)
    private KnowledgeGraph graph;

    @Column(nullable = false)
    private String label;

    @Enumerated(EnumType.STRING)
    @Column(name = "content_type")
    private ContentType contentType = ContentType.TEXT;

    @Column(name = "raw_content", columnDefinition = "TEXT")
    private String rawContent;

    @Column(name = "x_coordinate", nullable = false)
    private Double xCoordinate;

    @Column(name = "y_coordinate", nullable = false)
    private Double yCoordinate;

    @Column(name = "color_hex", length = 7)
    private String colorHex = "#2563eb";

    // Default Constructor
    public ConceptNode() {
    }

    // All-Args Constructor
    public ConceptNode(Long id, KnowledgeGraph graph, String label, ContentType contentType, String rawContent, Double xCoordinate, Double yCoordinate, String colorHex) {
        this.id = id;
        this.graph = graph;
        this.label = label;
        this.contentType = contentType != null ? contentType : ContentType.TEXT;
        this.rawContent = rawContent;
        this.xCoordinate = xCoordinate;
        this.yCoordinate = yCoordinate;
        this.colorHex = colorHex != null ? colorHex : "#2563eb";
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public KnowledgeGraph getGraph() { return graph; }
    public void setGraph(KnowledgeGraph graph) { this.graph = graph; }

    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }

    public ContentType getContentType() { return contentType; }
    public void setContentType(ContentType contentType) { this.contentType = contentType; }

    public String getRawContent() { return rawContent; }
    public void setRawContent(String rawContent) { this.rawContent = rawContent; }

    public Double getxCoordinate() { return xCoordinate; }
    public void setxCoordinate(Double xCoordinate) { this.xCoordinate = xCoordinate; }

    public Double getyCoordinate() { return yCoordinate; }
    public void setyCoordinate(Double yCoordinate) { this.yCoordinate = yCoordinate; }

    public String getColorHex() { return colorHex; }
    public void setColorHex(String colorHex) { this.colorHex = colorHex; }

    @Override
    public String toString() {
        return "ConceptNode{" +
                "id=" + id +
                ", label='" + label + '\'' +
                ", contentType=" + contentType +
                ", rawContent='" + rawContent + '\'' +
                ", xCoordinate=" + xCoordinate +
                ", yCoordinate=" + yCoordinate +
                ", colorHex='" + colorHex + '\'' +
                '}';
    }
}
