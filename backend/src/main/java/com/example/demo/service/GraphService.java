package com.example.demo.service;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.demo.dto.GraphDto;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.repository.KnowledgeGraphRepository;

@Service
public class GraphService {

    private final KnowledgeGraphRepository graphRepository;

    public GraphService(KnowledgeGraphRepository graphRepository) {
        this.graphRepository = graphRepository;
    }

    // Get all graphs
    public Page<KnowledgeGraph> getAllGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    // Get all public graphs
    public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
        return graphRepository.findByIsPublicTrue(pageable);
    }

    // Get graphs by owner
    public Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable) {
        return graphRepository.findByOwner_Id(ownerId, pageable);
    }

    // Get graph by id
    public Optional<KnowledgeGraph> getGraphById(Long id) {
        return graphRepository.findById(id);
    }

    // Create graph
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {
        return graphRepository.save(graph);
    }

    // Update graph
    public KnowledgeGraph updateGraph(Long id, GraphDto dto) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Knowledge Graph not found"));

        graph.setTitle(dto.getTitle());
        graph.setDescription(dto.getDescription());
        graph.setDomain(dto.getDomain());

        // DTO -> Entity
        graph.setIsPublic(dto.isPublic());

        return graphRepository.save(graph);
    }

    // Delete graph
    public String deleteGraph(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Knowledge Graph not found"));

        graphRepository.delete(graph);

        return "Knowledge Graph deleted successfully.";
    }

    // Search graphs
    public Page<KnowledgeGraph> searchGraphs(Pageable pageable) {
        return graphRepository.findAll(pageable);
    }

    // Calculate Complexity
    public Double calculateComplexity(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Knowledge Graph not found"));

        return graph.getComplexityScore();
    }

}