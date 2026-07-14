package com.example.demo.service;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.SystemAccountRepository;
import com.example.demo.repository.ConceptNodeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class InsightService {

    private final KnowledgeGraphRepository graphRepository;
    private final SystemAccountRepository accountRepository;
    private final ConceptNodeRepository nodeRepository;

    public InsightService(KnowledgeGraphRepository graphRepository,
                          SystemAccountRepository accountRepository,
                          ConceptNodeRepository nodeRepository) {
        this.graphRepository = graphRepository;
        this.accountRepository = accountRepository;
        this.nodeRepository = nodeRepository;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getPlatformStats() {
        long totalGraphs = graphRepository.count();
        long totalUsers = accountRepository.count();
        long publicGraphs = graphRepository.countByIsPublicTrue();

        List<KnowledgeGraph> allGraphs = graphRepository.findAll();
        double sumComplexity = 0.0;
        long totalNodes = 0;

        for (KnowledgeGraph g : allGraphs) {
            sumComplexity += g.getComplexityScore();
            totalNodes += nodeRepository.findAllByGraphId(g.getId()).size();
        }

        double avgComplexity = totalGraphs > 0 ? sumComplexity / totalGraphs : 0.0;
        double networkDensity = totalGraphs > 0 ? (double) totalNodes / totalGraphs : 0.0;

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalGraphs", totalGraphs);
        stats.put("totalUsers", totalUsers);
        stats.put("publicGraphs", publicGraphs);
        stats.put("avgComplexity", avgComplexity);
        stats.put("totalNodes", totalNodes);
        stats.put("networkDensity", networkDensity);

        return stats;
    }
}
