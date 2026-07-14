package com.example.demo.event;

import org.springframework.context.ApplicationEvent;

public class GraphComplexityEvent extends ApplicationEvent {
    private final Long graphId;
    private final long nodeCount;
    private final long edgeCount;

    /**
     * Custom Application Event matching the signature requirements
     * specified in the event layer architecture document.
     */
    public GraphComplexityEvent(Object source, Long graphId, long nodeCount, long edgeCount) {
        super(source);
        this.graphId = graphId;
        this.nodeCount = nodeCount;
        this.edgeCount = edgeCount;
    }

    public Long getGraphId() {
        return graphId;
    }

    public long getNodeCount() {
        return nodeCount;
    }

    public long getEdgeCount() {
        return edgeCount;
    }
}
