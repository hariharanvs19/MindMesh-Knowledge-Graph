package com.example.demo.service;

import java.util.Optional;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.demo.dto.GraphDto;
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
     * Get all graphs
     */
    public Page<KnowledgeGraph> getAllGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    /**
     * Get public graphs
     */
    public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
        return graphRepository.findByIsPublicTrue(pageable);
    }

    /**
     * Get graphs owned by a user
     */
    public Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable) {
        return graphRepository.findByOwner_Id(ownerId, pageable);
    }

    /**
     * Search graphs
     */
    public Page<KnowledgeGraph> searchGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    /**
     * Get graph by id
     */
    public Optional<KnowledgeGraph> getGraphById(Long id) {
        return graphRepository.findById(id);
    }

    /**
     * Create graph
     */
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        KnowledgeGraph savedGraph = graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphCreatedEvent(savedGraph.getId()));

        return savedGraph;
    }

    /**
     * Update graph
     */
    public KnowledgeGraph updateGraph(Long id, GraphDto dto) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graph.setTitle(dto.getTitle());
        graph.setDescription(dto.getDescription());
        graph.setDomain(dto.getDomain());
        graph.setIsPublic(dto.isPublic());

        KnowledgeGraph updatedGraph = graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphUpdatedEvent(updatedGraph.getId()));

        return updatedGraph;
    }

    /**
     * Delete graph
     */
    public String deleteGraph(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graphRepository.delete(graph);

        eventPublisher.publishEvent(
                new GraphDeletedEvent(id));

        return "KnowledgeGraph deleted successfully";
    }

    /**
     * Calculate graph complexity
     */
    public Double calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new ResourceNotFoundException(graphId));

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