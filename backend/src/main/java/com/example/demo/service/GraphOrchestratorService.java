// package com.example.demo.service;

// import com.example.demo.entity.KnowledgeGraph;
// import com.example.demo.event.GraphComplexityEvent;
// import com.example.demo.repository.KnowledgeGraphRepository;
// import com.example.demo.repository.ConceptNodeRepository;
// import com.example.demo.repository.SemanticEdgeRepository;
// import org.springframework.context.ApplicationEventPublisher;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// @Service
// public class GraphOrchestratorService {

//     private final KnowledgeGraphRepository graphRepository;
//     private final ConceptNodeRepository nodeRepository;
//     private final SemanticEdgeRepository edgeRepository;
//     private final ApplicationEventPublisher eventPublisher;

//     public GraphOrchestratorService(KnowledgeGraphRepository graphRepository,
//                                     ConceptNodeRepository nodeRepository,
//                                     SemanticEdgeRepository edgeRepository,
//                                     ApplicationEventPublisher eventPublisher) {
//         this.graphRepository = graphRepository;
//         this.nodeRepository = nodeRepository;
//         this.edgeRepository = edgeRepository;
//         this.eventPublisher = eventPublisher;
//     }

//     @Transactional
//     public KnowledgeGraph createGraph(KnowledgeGraph graph) {
//         if (graphRepository.existsByOwnerIdAndTitleIgnoreCase(graph.getOwner().getId(), graph.getTitle())) {
//             throw new RuntimeException("A graph with this title already exists for this owner.");
//         }
        
//         graph.setComplexityScore(0.0);
//         KnowledgeGraph savedGraph = graphRepository.save(graph);
        
//         // Explicitly matches: Object, Long, long, long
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
        
//         // Explicitly matches: Object, Long, long, long
//         eventPublisher.publishEvent(new GraphComplexityEvent(this, graphId, nodeCount, edgeCount));
        
//         return updatedGraph;
//     }
// }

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


