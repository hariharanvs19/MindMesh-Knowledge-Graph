package com.example.demo.event;

import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
public class ComplexityEventListener {

    @TransactionalEventListener(
            phase = TransactionPhase.AFTER_COMMIT)
    public void handleGraphComplexityEvent(
            GraphComplexityEvent event) {

        System.out.println("======================================");
        System.out.println("Graph Complexity Event Triggered");
        System.out.println("Graph ID : " + event.getGraphId());
        System.out.println("Node Count : " + event.getNodeCount());
        System.out.println("Edge Count : " + event.getEdgeCount());
        System.out.println("======================================");

        // Future enhancements:
        // - Send Notification
        // - Update Dashboard
        // - Generate Analytics
        // - Store Event History
    }
}