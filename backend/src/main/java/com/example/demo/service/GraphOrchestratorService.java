package com.example.demo.service;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.event.GraphComplexityEvent;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.SemanticEdgeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;

@Service
public class GraphOrchestratorService {

    private KnowledgeGraphRepository graphRepository;
    private ApplicationEventPublisher eventPublisher;

    @Autowired
    private ConceptNodeRepository nodeRepository;

    @Autowired
    private SemanticEdgeRepository edgeRepository;

    public GraphOrchestratorService() {
    }

    public GraphOrchestratorService(KnowledgeGraphRepository graphRepository,
                                    ApplicationEventPublisher eventPublisher) {
        this.graphRepository = graphRepository;
        this.eventPublisher = eventPublisher;
    }

    public List<KnowledgeGraph> getAllGraphs() {
        if (graphRepository == null) {
            return Collections.emptyList();
        }
        return graphRepository.findAll();
    }

    public List<KnowledgeGraph> getPublicGraphs() {
        if (graphRepository == null) {
            return Collections.emptyList();
        }
        return graphRepository.findAllPublicGraphs(Pageable.unpaged()).getContent();
    }

    public KnowledgeGraph getGraphById(Long id) {
        return graphRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));
    }

    @Transactional
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        graph.setComplexityScore(0.0);

        KnowledgeGraph savedGraph = graphRepository.save(graph);

        if (eventPublisher != null) {
            eventPublisher.publishEvent(
                    new GraphComplexityEvent(
                            this,
                            savedGraph.getId(),
                            0L,
                            0L));
        }

        return savedGraph;
    }

    @Transactional
    public KnowledgeGraph updateGraph(Long id, KnowledgeGraph updatedGraph) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));

        graph.setTitle(updatedGraph.getTitle());
        graph.setDomain(updatedGraph.getDomain());
        graph.setDescription(updatedGraph.getDescription());
        graph.setIsPublic(updatedGraph.getIsPublic());

        return graphRepository.save(graph);
    }

    @Transactional
    public String deleteGraph(Long id) {

        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));

        graphRepository.delete(graph);

        return "KnowledgeGraph deleted successfully.";
    }

    @Transactional
    public Double calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));

        long nodeCount = nodeRepository.findAllByGraphId(graphId).size();
        long edgeCount = edgeRepository.findAllByGraphId(graphId).size();

        double score = (nodeCount == 0) ? 0.0 : ((double) edgeCount * 2 / nodeCount);

        graph.setComplexityScore(score);

        graphRepository.save(graph);

        if (eventPublisher != null) {
            eventPublisher.publishEvent(
                    new GraphComplexityEvent(
                            this,
                            graphId,
                            nodeCount,
                            edgeCount));
        }

        return score;
    }
}