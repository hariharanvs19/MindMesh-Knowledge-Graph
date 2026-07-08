package com.example.demo.service;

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
import com.example.demo.repository.KnowledgeGraphRepository;

@Service
public class GraphOrchestratorService {

    private final KnowledgeGraphRepository graphRepository;
    private final ApplicationEventPublisher publisher;

    public GraphOrchestratorService(
            KnowledgeGraphRepository graphRepository,
            ApplicationEventPublisher publisher) {

        this.graphRepository = graphRepository;
        this.publisher = publisher;
    }

    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        if (graph.getOwner() != null &&
                graphRepository.existsByOwner_IdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        graph.getTitle())) {

            throw new BusinessValidationException(
                    "Graph title already exists.");
        }

        KnowledgeGraph saved = graphRepository.save(graph);

        publisher.publishEvent(
                new GraphComplexityCalculatedEvent(
                        saved.getId(),
                        saved.getComplexityScore()));

        return saved;
    }

    public KnowledgeGraph updateGraph(Long id, GraphDto dto) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graph.setTitle(dto.getTitle());
        graph.setDescription(dto.getDescription());
        graph.setDomain(dto.getDomain());
        graph.setIsPublic(dto.isPublic());

        KnowledgeGraph updated = graphRepository.save(graph);

        publisher.publishEvent(
                new GraphComplexityCalculatedEvent(
                        updated.getId(),
                        updated.getComplexityScore()));

        return updated;
    }

    public String deleteGraph(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graphRepository.delete(graph);

        publisher.publishEvent(
                new GraphComplexityCalculatedEvent(id, 0.0));

        return "KnowledgeGraph deleted successfully.";
    }

    public Optional<KnowledgeGraph> getGraphById(Long id) {
        return graphRepository.findById(id);
    }

    public Page<KnowledgeGraph> getAllGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
        return graphRepository.findByIsPublicTrue(pageable);
    }

    public Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable) {
        return graphRepository.findByOwner_Id(ownerId, pageable);
    }

    public Page<KnowledgeGraph> searchGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    public Double calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() -> new ResourceNotFoundException(graphId));

        double score = graph.getComplexityScore() == null
                ? 0.0
                : graph.getComplexityScore();

        publisher.publishEvent(
                new GraphComplexityCalculatedEvent(graphId, score));

        return score;
    }
}