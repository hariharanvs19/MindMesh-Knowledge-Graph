package com.example.demo.service;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.event.GraphComplexityCalculatedEvent;
import com.example.demo.event.GraphCreatedEvent;
import com.example.demo.event.GraphDeletedEvent;
import com.example.demo.event.GraphUpdatedEvent;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.EdgeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.NodeRepository;

@Service
public class GraphOrchestratorService {

    private final KnowledgeGraphRepository graphRepository;
    private final NodeRepository nodeRepository;
    private final EdgeRepository edgeRepository;
    private final ApplicationEventPublisher publisher;

    public GraphOrchestratorService(
            KnowledgeGraphRepository graphRepository,
            NodeRepository nodeRepository,
            EdgeRepository edgeRepository,
            ApplicationEventPublisher publisher) {

        this.graphRepository = graphRepository;
        this.nodeRepository = nodeRepository;
        this.edgeRepository = edgeRepository;
        this.publisher = publisher;
    }

    // ================= CREATE =================

    public KnowledgeGraph save(KnowledgeGraph graph) {

        KnowledgeGraph saved = graphRepository.save(graph);

        publisher.publishEvent(new GraphCreatedEvent(saved));

        return saved;
    }

    // ================= UPDATE =================

    public KnowledgeGraph update(KnowledgeGraph graph) {

        KnowledgeGraph updated = graphRepository.save(graph);

        publisher.publishEvent(new GraphUpdatedEvent(updated));

        return updated;
    }

    // ================= DELETE =================

    public void delete(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graphRepository.delete(graph);

        publisher.publishEvent(new GraphDeletedEvent(graph));
    }

    // ================= COMPLEXITY =================

    public Double calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new ResourceNotFoundException(graphId));

        long nodes = nodeRepository.countByKnowledgeGraph_Id(graphId);
        long edges = edgeRepository.countByKnowledgeGraph_Id(graphId);

        double score = (nodes * 1.5) + (edges * 2.0);

        graph.setComplexityScore(score);

        graphRepository.save(graph);

        publisher.publishEvent(
                new GraphComplexityCalculatedEvent(
                        graphId,
                        score));

        return score;
    }
}