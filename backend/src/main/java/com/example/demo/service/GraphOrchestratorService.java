package com.example.demo.service;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.entity.SystemAccount;
import com.example.demo.event.GraphComplexityEvent;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.SemanticEdgeRepository;
import com.example.demo.repository.SystemAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class GraphOrchestratorService {

    private final KnowledgeGraphRepository graphRepository;
    private final ApplicationEventPublisher eventPublisher;
    private final SystemAccountRepository accountRepository;

    @Autowired
    private ConceptNodeRepository nodeRepository;

    @Autowired
    private SemanticEdgeRepository edgeRepository;

    public GraphOrchestratorService(KnowledgeGraphRepository graphRepository,
                                    ApplicationEventPublisher eventPublisher,
                                    SystemAccountRepository accountRepository) {
        this.graphRepository = graphRepository;
        this.eventPublisher = eventPublisher;
        this.accountRepository = accountRepository;
    }

    // ============================
    // Resolve Current Authenticated Account
    // ============================
    private SystemAccount getCurrentAccount() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || authentication.getName() == null) {
            throw new RuntimeException("No authenticated user found");
        }

        String username = authentication.getName();

        return accountRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("Authenticated account not found: " + username));
    }

    public List<KnowledgeGraph> getAllGraphs() {
        return graphRepository.findAll();
    }

    public Page<KnowledgeGraph> getPublicGraphs() {
        return graphRepository.findAllPublicGraphs(Pageable.unpaged());
    }

    public KnowledgeGraph getGraphById(Long id) {
        return graphRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));
    }

    @Transactional
    public KnowledgeGraph createGraph(KnowledgeGraph graph) {

        graph.setComplexityScore(0.0);
        graph.setOwner(getCurrentAccount());

        KnowledgeGraph savedGraph = graphRepository.save(graph);

        eventPublisher.publishEvent(
                new GraphComplexityEvent(
                        this,
                        savedGraph.getId(),
                        0L,
                        0L));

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
    public KnowledgeGraph calculateComplexity(Long graphId) {

        KnowledgeGraph graph = graphRepository.findById(graphId)
                .orElseThrow(() ->
                        new RuntimeException("Knowledge graph not found"));

        long nodeCount = 0;
        long edgeCount = 0;

        if (nodeRepository != null) {
            List<?> nodes = nodeRepository.findAllByGraphId(graphId);
            if (nodes != null) {
                nodeCount = nodes.size();
            }
        }

        if (edgeRepository != null) {
            List<?> edges = edgeRepository.findAllByGraphId(graphId);
            if (edges != null) {
                edgeCount = edges.size();
            }
        }

        double score = (nodeCount == 0)
                ? 0.0
                : ((double) edgeCount * 2 / nodeCount);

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