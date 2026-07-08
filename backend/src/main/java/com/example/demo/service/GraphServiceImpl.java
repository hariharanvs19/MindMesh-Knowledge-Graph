package com.example.demo.service.impl;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.demo.dto.GraphDto;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.service.GraphService;

@Service
public class GraphServiceImpl implements GraphService {

    private final KnowledgeGraphRepository repository;

    public GraphServiceImpl(KnowledgeGraphRepository repository) {
        this.repository = repository;
    }

    @Override
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        if (graph.getOwner() != null &&
                repository.existsByOwner_IdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        graph.getTitle())) {

            throw new BusinessValidationException("Graph title already exists.");
        }

        return repository.save(graph);
    }

    @Override
    public KnowledgeGraph updateGraph(Long id, GraphDto dto) {

        KnowledgeGraph graph = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        graph.setTitle(dto.getTitle());
        graph.setDescription(dto.getDescription());
        graph.setDomain(dto.getDomain());
        graph.setIsPublic(dto.isPublic());

        return repository.save(graph);
    }

    @Override
    public String deleteGraph(Long id) {

        KnowledgeGraph graph = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        repository.delete(graph);

        return "KnowledgeGraph deleted successfully.";
    }

    @Override
    public Optional<KnowledgeGraph> getGraphById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Page<KnowledgeGraph> getAllGraphs(Pageable pageable) {
        return repository.findAll(pageable);
    }

    @Override
    public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
        return repository.findByIsPublicTrue(pageable);
    }

    @Override
    public Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable) {
        return repository.findByOwner_Id(ownerId, pageable);
    }

    @Override
    public Page<KnowledgeGraph> searchGraphs(Pageable pageable) {
        return repository.findAll(pageable);
    }
}