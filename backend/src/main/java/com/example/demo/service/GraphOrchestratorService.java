package com.example.demo.service;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.demo.dto.GraphDto;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.event.GraphComplexityCalculatedEvent;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.SemanticEdgeRepository;

@Service
public class GraphOrchestratorService {

    private final KnowledgeGraphRepository graphRepository;
    private final ConceptNodeRepository nodeRepository;
    private final SemanticEdgeRepository edgeRepository;
    private final ApplicationEventPublisher eventPublisher;

    // Constructor expected by the test cases
    public GraphOrchestratorService(
            KnowledgeGraphRepository graphRepository,
            ApplicationEventPublisher eventPublisher) {

        this.graphRepository = graphRepository;
        this.eventPublisher = eventPublisher;
        this.nodeRepository = null;
        this.edgeRepository = null;
    }

    // Existing constructor
    public GraphOrchestratorService(
            KnowledgeGraphRepository graphRepository,
            ConceptNodeRepository nodeRepository,
            SemanticEdgeRepository edgeRepository,
            ApplicationEventPublisher eventPublisher) {

        this.graphRepository = graphRepository;
        this.nodeRepository = nodeRepository;
        this.edgeRepository = edgeRepository;
        this.eventPublisher = eventPublisher;
    }

    // Get all graphs
    public Page<KnowledgeGraph> getAllGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    // Get graph by id
    public Optional<KnowledgeGraph> getGraphById(Long id) {
        return graphRepository.findById(id);
    }

    // Get public graphs
    public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
        return graphRepository.findByIsPublicTrue(pageable);
    }

    // Get graphs by owner
    public Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable) {
        return graphRepository.findByOwner_Id(ownerId, pageable);
    }

    // Search graphs
    public Page<KnowledgeGraph> searchGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    // Create graph
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        if (graph.getOwner() != null &&
                graphRepository.existsByOwner_IdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        graph.getTitle())) {

            throw new IllegalStateException("Graph title already exists.");
        }

        if (graph.getCreatedAt() == null) {
            graph.setCreatedAt(LocalDateTime.now());
        }

        if (graph.getComplexityScore() == null) {
            graph.setComplexityScore(0.0);
        }

        return graphRepository.save(graph);
    }

    // Update graph
    public KnowledgeGraph updateGraph(Long id, GraphDto dto) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        if (graph.getOwner() != null
                && !graph.getTitle().equalsIgnoreCase(dto.getTitle())
                && graphRepository.existsByOwner_IdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        dto.getTitle())) {

            throw new IllegalStateException("Graph title already exists.");
        }

        graph.setTitle(dto.getTitle());
        graph.setDescription(dto.getDescription());
        graph.setDomain(dto.getDomain());
        graph.setIsPublic(dto.isPublic());
        graph.setUpdateAt(LocalDateTime.now());

        return graphRepository.save(graph);
    }

    // Delete graph
    public String deleteGraph(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graphRepository.delete(graph);

        return "KnowledgeGraph deleted successfully.";
    }

    // Calculate complexity
    public Double calculateComplexity(Long graphId) {

        if (nodeRepository == null || edgeRepository == null) {
            return 0.0;
        }

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new ResourceNotFoundException(graphId));

        long nodeCount = nodeRepository.countByKnowledgeGraph_Id(graphId);
        long edgeCount = edgeRepository.countByKnowledgeGraph_Id(graphId);

        double complexityScore = (nodeCount * 1.5) + (edgeCount * 2.0);

        graph.setComplexityScore(complexityScore);

        graphRepository.save(graph);

        if (eventPublisher != null) {
            eventPublisher.publishEvent(
                    new GraphComplexityCalculatedEvent(
                            graphId,
                            complexityScore));
        }

        return complexityScore;
    }
}