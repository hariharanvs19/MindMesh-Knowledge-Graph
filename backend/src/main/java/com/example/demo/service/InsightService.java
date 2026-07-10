package com.example.demo.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.SystemAccountRepository;

@Service
public class InsightService {

    private final KnowledgeGraphRepository knowledgeGraphRepository;
    private final SystemAccountRepository systemAccountRepository;

    public InsightService(KnowledgeGraphRepository knowledgeGraphRepository,
                          SystemAccountRepository systemAccountRepository) {

        this.knowledgeGraphRepository = knowledgeGraphRepository;
        this.systemAccountRepository = systemAccountRepository;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getPlatformStats() {

        Map<String, Object> stats = new HashMap<>();

        // Total graphs
        long totalGraphs = knowledgeGraphRepository.count();

        // Total users
        long totalUsers = systemAccountRepository.count();

        // Public graphs
        long publicGraphs = knowledgeGraphRepository.countByIsPublicTrue();

        // Fetch all graphs
        List<KnowledgeGraph> graphs = knowledgeGraphRepository.findAll();

        // Average Complexity
        double avgComplexity = graphs.stream()
                .mapToDouble(g -> g.getComplexityScore() == null ? 0.0 : g.getComplexityScore())
                .average()
                .orElse(0.0);

        // Total Nodes
        long totalNodes = graphs.stream()
                .mapToLong(g -> g.getNodes() == null ? 0 : g.getNodes().size())
                .sum();

        // Network Density
        double networkDensity = totalGraphs == 0
                ? 0.0
                : (double) totalNodes / totalGraphs;

        stats.put("totalGraphs", totalGraphs);
        stats.put("totalUsers", totalUsers);
        stats.put("publicGraphs", publicGraphs);
        stats.put("avgComplexity", avgComplexity);
        stats.put("totalNodes", totalNodes);
        stats.put("networkDensity", networkDensity);

        return stats;
    }
}