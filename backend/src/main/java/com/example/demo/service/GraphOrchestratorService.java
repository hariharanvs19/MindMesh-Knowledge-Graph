package com.example.demo.service;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.event.GraphComplexityEvent;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.SemanticEdgeRepository;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class GraphOrchestratorService {

    private final KnowledgeGraphRepository graphRepository;
    private final ApplicationEventPublisher eventPublisher;
    private final ConceptNodeRepository nodeRepository;
    private final SemanticEdgeRepository edgeRepository;

    public GraphOrchestratorService(
            KnowledgeGraphRepository graphRepository,
            ApplicationEventPublisher eventPublisher,
            ConceptNodeRepository nodeRepository,
            SemanticEdgeRepository edgeRepository) {

        this.graphRepository = graphRepository;
        this.eventPublisher = eventPublisher;
        this.nodeRepository = nodeRepository;
        this.edgeRepository = edgeRepository;
    }

    // ============================
    // Get All Graphs
    // ============================
    public List<KnowledgeGraph> getAllGraphs() {
        return graphRepository.findAll();
    }

    // ============================
    // Get Public Graphs
    // ============================
    public Page<KnowledgeGraph> getPublicGraphs() {
        return graphRepository.findAllPublicGraphs(Pageable.unpaged());
    }

    // ============================
    // Get Graph By Id
    // ============================
    public KnowledgeGraph getGraphById(Long id) {

        return graphRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));
    }

    // ============================
    // Create Graph
    // ============================
    @Transactional
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        graph.setComplexityScore(0.0);

        KnowledgeGraph savedGraph = graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityEvent(
                        this,
                        savedGraph.getId(),
                        0L,
                        0L));

        return savedGraph;
    }

    // ============================
    // Update Graph
    // ============================
    @Transactional
    public KnowledgeGraph updateGraph(Long id,
                                      KnowledgeGraph updatedGraph) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));

        graph.setTitle(updatedGraph.getTitle());
        graph.setDomain(updatedGraph.getDomain());
        graph.setDescription(updatedGraph.getDescription());
        graph.setIsPublic(updatedGraph.getIsPublic());

        return graphRepository.save(graph);
    }

    // ============================
    // Delete Graph
    // ============================
    @Transactional
    public String deleteGraph(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));

        graphRepository.delete(graph);

        return "Knowledge Graph deleted successfully.";
    }

    // ============================
    // Calculate Complexity
    // ============================
    @Transactional
    public KnowledgeGraph calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));

        long nodeCount =
                nodeRepository.findAllByGraphId(graphId).size();

        long edgeCount =
                edgeRepository.findAllByGraphId(graphId).size();

        double score;

        if (nodeCount == 0) {
            score = 0.0;
        } else {
            score = ((double) edgeCount * 2) / nodeCount;
        }

        graph.setComplexityScore(score);

        KnowledgeGraph savedGraph = graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityEvent(
                        this,
                        graphId,
                        nodeCount,
                        edgeCount));

        return savedGraph;
    }
}