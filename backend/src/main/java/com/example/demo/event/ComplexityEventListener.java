package com.example.demo.event;

import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
public class ComplexityEventListener {

    /**
     * Catches GraphComplexityEvent signals directly.
     * Configured as a TransactionalEventListener using AFTER_COMMIT phase 
     * to safely fulfill the post-commit validation rule.
     *
     * @param event The published graph topology updates payload
     */
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void handleGraphComplexityChange(GraphComplexityEvent event) {
        Long graphId = event.getGraphId();
        long nodes = event.getNodeCount();
        long edges = event.getEdgeCount();

        // Downstream tracking or operational analytics pipeline hook
        System.out.println("Post-Commit processed topology updates for Graph ID: " + graphId);
        System.out.println("Current metrics logged -> Nodes Count: " + nodes + " | Edges Count: " + edges);
    }
}
