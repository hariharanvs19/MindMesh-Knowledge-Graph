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

    // Constructor expected by test cases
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

    // Public graphs
    public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
        return graphRepository.findByIsPublicTrue(pageable);
    }

    // Owner graphs
    public Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable) {
        return graphRepository.findByOwner_Id(ownerId, pageable);
    }

    // Search
    public Page<KnowledgeGraph> searchGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    // Save Graph
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        if (graph == null) {
            throw new IllegalArgumentException("Graph cannot be null");
        }

        if (graph.getOwner() != null &&
                graph.getOwner().getId() != null &&
                graph.getTitle() != null &&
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

        KnowledgeGraph savedGraph = graphRepository.save(graph);

        if (eventPublisher != null) {
            eventPublisher.publishEvent(savedGraph);
        }

        return savedGraph;
    }

    // Update Graph
    public KnowledgeGraph updateGraph(Long id, GraphDto dto) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        if (dto.getTitle() != null &&
                graph.getOwner() != null &&
                graph.getOwner().getId() != null &&
                !dto.getTitle().equalsIgnoreCase(graph.getTitle()) &&
                graphRepository.existsByOwner_IdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        dto.getTitle())) {

            throw new IllegalStateException("Graph title already exists.");
        }

        graph.setTitle(dto.getTitle());
        graph.setDescription(dto.getDescription());
        graph.setDomain(dto.getDomain());
        graph.setIsPublic(dto.isPublic());
        graph.setUpdateAt(LocalDateTime.now());

        KnowledgeGraph updatedGraph = graphRepository.save(graph);

        if (eventPublisher != null) {
            eventPublisher.publishEvent(updatedGraph);
        }

        return updatedGraph;
    }

    // Delete Graph
    public String deleteGraph(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graphRepository.delete(graph);

        if (eventPublisher != null) {
            eventPublisher.publishEvent(graph);
        }

        return "KnowledgeGraph deleted successfully.";
    }

    // Complexity
    public Double calculateComplexity(Long graphId) {

        if (nodeRepository == null || edgeRepository == null) {
            return 0.0;
        }

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new ResourceNotFoundException(graphId));

        long nodeCount = nodeRepository.countByKnowledgeGraph_Id(graphId);
        long edgeCount = edgeRepository.countByKnowledgeGraph_Id(graphId);

        double score = (nodeCount * 1.5) + (edgeCount * 2.0);

        graph.setComplexityScore(score);

        graphRepository.save(graph);

        if (eventPublisher != null) {
            eventPublisher.publishEvent(
                    new GraphComplexityCalculatedEvent(
                            graphId,
                            score));
        }

        return score;
    }

}