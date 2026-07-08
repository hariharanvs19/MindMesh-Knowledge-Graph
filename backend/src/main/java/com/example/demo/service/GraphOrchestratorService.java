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
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.SemanticEdgeRepository;

@Service
public class GraphOrchestratorService implements GraphService {

    private final KnowledgeGraphRepository graphRepository;
    private final ConceptNodeRepository nodeRepository;
    private final SemanticEdgeRepository edgeRepository;
    private final ApplicationEventPublisher eventPublisher;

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

    @Override
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        if (graph.getOwner() != null &&
                graphRepository.existsByOwner_IdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        graph.getTitle())) {

            throw new BusinessValidationException(
                    "Graph title already exists.");
        }

        if (graph.getCreatedAt() == null) {
            graph.setCreatedAt(LocalDateTime.now());
        }

        if (graph.getComplexityScore() == null) {
            graph.setComplexityScore(0.0);
        }

        KnowledgeGraph savedGraph = graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityCalculatedEvent(
                        savedGraph.getId(),
                        savedGraph.getComplexityScore()));

        return savedGraph;
    }

    @Override
    public Page<KnowledgeGraph> getAllGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    @Override
    public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
        return graphRepository.findByIsPublicTrue(pageable);
    }

    @Override
    public Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable) {
        return graphRepository.findByOwner_Id(ownerId, pageable);
    }

    @Override
    public Page<KnowledgeGraph> searchGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    @Override
    public Optional<KnowledgeGraph> getGraphById(Long id) {
        return graphRepository.findById(id);
    }

    @Override
    public KnowledgeGraph updateGraph(Long id, GraphDto dto) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        if (graph.getOwner() != null
                && !graph.getTitle().equalsIgnoreCase(dto.getTitle())
                && graphRepository.existsByOwner_IdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        dto.getTitle())) {

            throw new BusinessValidationException(
                    "Graph title already exists.");
        }

        graph.setTitle(dto.getTitle());
        graph.setDescription(dto.getDescription());
        graph.setDomain(dto.getDomain());
        graph.setIsPublic(dto.isPublic());
        graph.setUpdateAt(LocalDateTime.now());

        KnowledgeGraph updatedGraph = graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityCalculatedEvent(
                        updatedGraph.getId(),
                        updatedGraph.getComplexityScore()));

        return updatedGraph;
    }

    @Override
    public String deleteGraph(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graphRepository.delete(graph);

        eventPublisher.publishEvent(
                new GraphComplexityCalculatedEvent(id, 0.0));

        return "KnowledgeGraph deleted successfully.";
    }

    public Double calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new ResourceNotFoundException(graphId));

        long nodeCount =
                nodeRepository.countByKnowledgeGraph_Id(graphId);

        long edgeCount =
                edgeRepository.countByKnowledgeGraph_Id(graphId);

        double complexityScore =
                (nodeCount * 1.5) + (edgeCount * 2.0);

        graph.setComplexityScore(complexityScore);

        graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityCalculatedEvent(
                        graphId,
                        complexityScore));

        return complexityScore;
    }
}