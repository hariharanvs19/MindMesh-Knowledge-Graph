package com.example.demo.service;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.event.GraphComplexityEvent;
import com.example.demo.repository.KnowledgeGraphRepository;

@Service
public class GraphOrchestratorServiceImpl
        implements GraphOrchestratorService {

    private final KnowledgeGraphRepository knowledgeGraphRepository;
    private final ApplicationEventPublisher eventPublisher;

    public GraphOrchestratorServiceImpl(
            KnowledgeGraphRepository knowledgeGraphRepository,
            ApplicationEventPublisher eventPublisher) {

        this.knowledgeGraphRepository = knowledgeGraphRepository;
        this.eventPublisher = eventPublisher;
    }

    @Override
    @Transactional
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        boolean exists =
                knowledgeGraphRepository
                .existsByOwnerIdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        graph.getTitle());

        if (exists) {
            throw new RuntimeException("Graph title already exists.");
        }

        graph.setComplexityScore(0.0);

        KnowledgeGraph savedGraph =
                knowledgeGraphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityEvent(savedGraph));

        return savedGraph;
    }

    @Override
    @Transactional
    public KnowledgeGraph calculateComplexity(Long graphId) {

        KnowledgeGraph graph =
                knowledgeGraphRepository.findById(graphId)
                .orElseThrow(() ->
                        new RuntimeException("Graph not found"));

        int nodeCount =
                graph.getNodes() == null
                        ? 0
                        : graph.getNodes().size();

        int edgeCount =
                graph.getEdges() == null
                        ? 0
                        : graph.getEdges().size();

        if (nodeCount < 1) {
            nodeCount = 1;
        }

        double complexity =
                (edgeCount * 2.0) / nodeCount;

        graph.setComplexityScore(complexity);

        KnowledgeGraph updatedGraph =
                knowledgeGraphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityEvent(updatedGraph));

        return updatedGraph;
    }
}