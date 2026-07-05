package com.example.demo.service;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.demo.dto.GraphDto;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.exception.ResourceNotFoundException;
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
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graph.setTitle(dto.getTitle());
        graph.setDescription(dto.getDescription());
        graph.setDomain(dto.getDomain());
        graph.setIsPublic(dto.isPublic());

        return graphRepository.save(graph);
    }

    // Delete graph
    public String deleteGraph(Long id) {

        if (!graphRepository.existsById(id)) {
            throw new ResourceNotFoundException(id);
        }

        graphRepository.deleteById(id);

        return "Knowledge Graph deleted successfully";
    }

    // Calculate complexity
    public Double calculateComplexity(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        return graph.getComplexityScore();
    }
}