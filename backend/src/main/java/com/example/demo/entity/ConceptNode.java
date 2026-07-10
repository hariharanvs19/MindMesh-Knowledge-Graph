package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "concept_nodes")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class ConceptNode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "graph_id", nullable = false)
    @JsonIgnore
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

    // Enum
    public enum ContentType {
        TEXT,
        IMAGE,
        URL
    }

    // Default Constructor
    public ConceptNode() {
    }

    // Parameterized Constructor
    public ConceptNode(Long id, KnowledgeGraph graph, String label,
                       ContentType contentType, String rawContent,
                       Double xCoordinate, Double yCoordinate,
                       String colorHex) {
        this.id = id;
        this.graph = graph;
        this.label = label;
        this.contentType = contentType;
        this.rawContent = rawContent;
        this.xCoordinate = xCoordinate;
        this.yCoordinate = yCoordinate;
        this.colorHex = colorHex;
    }

    // Getter and Setter for id
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    // Getter and Setter for graph
    public KnowledgeGraph getGraph() {
        return graph;
    }

    public void setGraph(KnowledgeGraph graph) {
        this.graph = graph;
    }

    // Getter and Setter for label
    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    // Getter and Setter for contentType
    public ContentType getContentType() {
        return contentType;
    }

    public void setContentType(ContentType contentType) {
        this.contentType = contentType;
    }

    // Getter and Setter for rawContent
    public String getRawContent() {
        return rawContent;
    }

    public void setRawContent(String rawContent) {
        this.rawContent = rawContent;
    }

    // Getter and Setter for xCoordinate
    public Double getXCoordinate() {
        return xCoordinate;
    }

    public void setXCoordinate(Double xCoordinate) {
        this.xCoordinate = xCoordinate;
    }

    // Getter and Setter for yCoordinate
    public Double getYCoordinate() {
        return yCoordinate;
    }

    public void setYCoordinate(Double yCoordinate) {
        this.yCoordinate = yCoordinate;
    }

    // Getter and Setter for colorHex
    public String getColorHex() {
        return colorHex;
    }

    public void setColorHex(String colorHex) {
        this.colorHex = colorHex;
    }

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