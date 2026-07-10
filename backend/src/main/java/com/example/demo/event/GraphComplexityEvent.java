package com.example.demo.event;

import org.springframework.context.ApplicationEvent;

import com.example.demo.entity.KnowledgeGraph;

public class GraphComplexityEvent extends ApplicationEvent {

    private Long graphId;
    private int nodeCount;
    private int edgeCount;

    public GraphComplexityEvent(KnowledgeGraph graph) {
        super(graph);

        this.graphId = graph.getId();

        this.nodeCount = graph.getNodes() == null
                ? 0
                : graph.getNodes().size();

        this.edgeCount = graph.getEdges() == null
                ? 0
                : graph.getEdges().size();
    }

    public Long getGraphId() {
        return graphId;
    }

    public void setGraphId(Long graphId) {
        this.graphId = graphId;
    }

    public int getNodeCount() {
        return nodeCount;
    }

    public void setNodeCount(int nodeCount) {
        this.nodeCount = nodeCount;
    }

    public int getEdgeCount() {
        return edgeCount;
    }

    public void setEdgeCount(int edgeCount) {
        this.edgeCount = edgeCount;
    }

    @Override
    public String toString() {
        return "GraphComplexityEvent{" +
                "graphId=" + graphId +
                ", nodeCount=" + nodeCount +
                ", edgeCount=" + edgeCount +
                '}';
    }
}