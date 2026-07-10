package com.example.demo.event;

public class GraphComplexityCalculatedEvent {

    private Long graphId;
    private Double complexityScore;

    public GraphComplexityCalculatedEvent(Long graphId, Double complexityScore) {
        this.graphId = graphId;
        this.complexityScore = complexityScore;
    }

    public Long getGraphId() {
        return graphId;
    }

    public void setGraphId(Long graphId) {
        this.graphId = graphId;
    }

    public Double getComplexityScore() {
        return complexityScore;
    }

    public void setComplexityScore(Double complexityScore) {
        this.complexityScore = complexityScore;
    }
}