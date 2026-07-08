package com.example.demo.service.impl;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.event.GraphComplexityCalculatedEvent;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.SemanticEdgeRepository;
import com.example.demo.service.GraphOrchestratorService;

@Service
public class GraphOrchestratorServiceImpl implements GraphOrchestratorService {

    private final KnowledgeGraphRepository graphRepository;
    private final ConceptNodeRepository nodeRepository;
    private final SemanticEdgeRepository edgeRepository;
    private final ApplicationEventPublisher publisher;

    public GraphOrchestratorServiceImpl(
            KnowledgeGraphRepository graphRepository,
            ConceptNodeRepository nodeRepository,
            SemanticEdgeRepository edgeRepository,
            ApplicationEventPublisher publisher) {

        this.graphRepository = graphRepository;
        this.nodeRepository = nodeRepository;
        this.edgeRepository = edgeRepository;
        this.publisher = publisher;
    }

    @Override
    public Double calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new ResourceNotFoundException(graphId));

        long nodes = nodeRepository.countByKnowledgeGraph_Id(graphId);
        long edges = edgeRepository.countByKnowledgeGraph_Id(graphId);

        double score = (nodes * 1.5) + (edges * 2);

        graph.setComplexityScore(score);

        graphRepository.save(graph);

        publisher.publishEvent(
                new GraphComplexityCalculatedEvent(graphId, score));

        return score;
    }
}