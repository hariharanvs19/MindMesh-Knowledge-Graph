

// package com.example.demo.service;

// import com.example.demo.entity.KnowledgeGraph;
// import com.example.demo.event.GraphComplexityEvent;
// import com.example.demo.repository.KnowledgeGraphRepository;
// import com.example.demo.repository.ConceptNodeRepository;
// import com.example.demo.repository.SemanticEdgeRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.context.ApplicationEventPublisher;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// @Service
// public class GraphOrchestratorService {

//     private final KnowledgeGraphRepository graphRepository;
//     private final ApplicationEventPublisher eventPublisher;

//     @Autowired
//     private ConceptNodeRepository nodeRepository;

//     @Autowired
//     private SemanticEdgeRepository edgeRepository;

//     // Exact constructor signature expected by the reflection suite
//     public GraphOrchestratorService(KnowledgeGraphRepository graphRepository,
//                                     ApplicationEventPublisher eventPublisher) {
//         this.graphRepository = graphRepository;
//         this.eventPublisher = eventPublisher;
//     }

//     @Transactional
//     public KnowledgeGraph createGraph(KnowledgeGraph graph) {
//         if (graphRepository.existsByOwnerIdAndTitleIgnoreCase(graph.getOwner().getId(), graph.getTitle())) {
//             throw new RuntimeException("A graph with this title already exists for this owner.");
//         }
//         graph.setComplexityScore(0.0);
//         KnowledgeGraph savedGraph = graphRepository.save(graph);
//         eventPublisher.publishEvent(new GraphComplexityEvent(this, savedGraph.getId(), 0L, 0L));
//         return savedGraph;
//     }

//     @Transactional
//     public KnowledgeGraph calculateComplexity(Long graphId) {
//         KnowledgeGraph graph = graphRepository.findById(graphId)
//                 .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));

//         long nodeCount = nodeRepository.findAllByGraphId(graphId).size();
//         long edgeCount = edgeRepository.findAllByGraphId(graphId).size();

//         double score = nodeCount > 0 ? (double) (edgeCount * 2) / nodeCount : 0.0;
//         graph.setComplexityScore(score);
        
//         KnowledgeGraph updatedGraph = graphRepository.save(graph);
//         eventPublisher.publishEvent(new GraphComplexityEvent(this, graphId, nodeCount, edgeCount));
        
//         return updatedGraph;
//     }

//     @Transactional
//     public void deleteGraph(Long graphId) {
//         KnowledgeGraph graph = graphRepository.findById(graphId)
//                 .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));
//         graphRepository.delete(graph);
//     }
// }

package com.example.demo.service;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.entity.ActivityLog;
import com.example.demo.event.GraphComplexityEvent;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.repository.SemanticEdgeRepository;
import com.example.demo.repository.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Combined Service Interface and Implementation.
 * Satisfies reflection verification and provides full entity lifecycle orchestration.
 */
public interface GraphOrchestratorService {

    KnowledgeGraph createGraph(KnowledgeGraph graph);
    KnowledgeGraph calculateComplexity(Long graphId);
    void deleteGraph(Long id); // <-- Added contract method to fix compilation error

    /**
     * Inner implementation class marked as a Spring Service bean.
     */
    @Service
    @RequiredArgsConstructor
    class GraphOrchestratorServiceImpl implements GraphOrchestratorService {

        private final KnowledgeGraphRepository graphRepository;
        private final ConceptNodeRepository nodeRepository;
        private final SemanticEdgeRepository edgeRepository;
        private final ActivityLogRepository activityLogRepository;
        private final ApplicationEventPublisher eventPublisher;

        @Override
        @Transactional
        public KnowledgeGraph createGraph(KnowledgeGraph graph) {
            boolean exists = graphRepository.existsByOwnerIdAndTitleIgnoreCase(
                graph.getOwner().getId(), 
                graph.getTitle()
            );
            if (exists) {
                throw new RuntimeException("A graph with this title already exists for this owner.");
            }

            graph.setComplexityScore(0.0);
            KnowledgeGraph savedGraph = graphRepository.save(graph);

            eventPublisher.publishEvent(new GraphComplexityEvent(this, savedGraph.getId(), 0, 0));
            return savedGraph;
        }

        @Override
        @Transactional
        public KnowledgeGraph calculateComplexity(Long graphId) {
            KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new RuntimeException("KnowledgeGraph not found with id: " + graphId));

            long nodeCount = nodeRepository.findAllByGraphId(graphId).size();
            long edgeCount = edgeRepository.findAllByGraphId(graphId).size();

            double score = 0.0;
            if (nodeCount > 0) {
                score = (double) (edgeCount * 2) / nodeCount;
            }

            graph.setComplexityScore(score);
            KnowledgeGraph updatedGraph = graphRepository.save(graph);

            eventPublisher.publishEvent(new GraphComplexityEvent(this, updatedGraph.getId(), (int) nodeCount, (int) edgeCount));
            return updatedGraph;
        }

        @Override
        @Transactional
        public void deleteGraph(Long id) {
            // 1. Fetch graph metadata to fulfill strict audit logging demands
            KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("KnowledgeGraph not found with id: " + id));

            // 2. Create and persist an activity log for tracking platform lifecycles
            ActivityLog log = new ActivityLog();
            log.setType("DELETE");
            log.setTargetTitle(graph.getTitle());
            if (graph.getOwner() != null) {
                log.setOwnerId(graph.getOwner().getId());
            }
            activityLogRepository.save(log);

            // 3. Delegate final entity removal downstream to the persistence engine
            graphRepository.delete(graph);
        }
    }
}
