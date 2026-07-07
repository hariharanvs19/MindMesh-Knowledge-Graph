package com.example.demo.service;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.event.GraphComplexityCalculatedEvent;
import com.example.demo.repository.EdgeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.NodeRepository;

@Service
public class GraphOrchestratorService {

    private final KnowledgeGraphRepository graphRepository;
    private final NodeRepository nodeRepository;
    private final EdgeRepository edgeRepository;
    private final ApplicationEventPublisher eventPublisher;

    public GraphOrchestratorService(
            KnowledgeGraphRepository graphRepository,
            NodeRepository nodeRepository,
            EdgeRepository edgeRepository,
            ApplicationEventPublisher eventPublisher) {

        this.graphRepository = graphRepository;
        this.nodeRepository = nodeRepository;
        this.edgeRepository = edgeRepository;
        this.eventPublisher = eventPublisher;
    }

    /**
     * Calculates the complexity score of a graph.
     */
    public Double calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new RuntimeException("Graph not found"));

        long nodeCount = nodeRepository.countByKnowledgeGraph_Id(graphId);
        long edgeCount = edgeRepository.countByKnowledgeGraph_Id(graphId);

        double complexityScore = (nodeCount * 1.5) + (edgeCount * 2.0);

        graph.setComplexityScore(complexityScore);

        graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityCalculatedEvent(
                        graphId,
                        complexityScore));

        return complexityScore;
    }

}