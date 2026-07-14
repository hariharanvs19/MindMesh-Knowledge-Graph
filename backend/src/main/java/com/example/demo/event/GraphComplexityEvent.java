// package com.example.demo.event;

// import org.springframework.context.ApplicationEvent;

// public class GraphComplexityEvent extends ApplicationEvent {
//     private final Long graphId;
//     private final long nodeCount;
//     private final long edgeCount;

//     /**
//      * Complete four-argument constructor matching primitive long types.
//      */
//     public GraphComplexityEvent(Object source, Long graphId, long nodeCount, long edgeCount) {
//         super(source);
//         this.graphId = graphId;
//         this.nodeCount = nodeCount;
//         this.edgeCount = edgeCount;
//     }

//     public Long getGraphId() {
//         return graphId;
//     }

//     public long getNodeCount() {
//         return nodeCount;
//     }

//     public long getEdgeCount() {
//         return edgeCount;
//     }
// }

package com.example.demo.event;

import org.springframework.context.ApplicationEvent;

public class GraphComplexityEvent extends ApplicationEvent {
    private final Long graphId;
    private final long nodeCount;
    private final long edgeCount;

    /**
     * Custom Application Event capturing topological modifications.
     * 
     * @param source    The object publishing the event
     * @param graphId   The unique identifier of the changed knowledge graph
     * @param nodeCount Total conceptual nodes recorded inside the graph boundaries
     * @param edgeCount Total active semantic edge paths mapped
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
