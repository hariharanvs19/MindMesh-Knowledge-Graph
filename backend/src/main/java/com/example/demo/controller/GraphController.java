package com.example.demo.controller;

import java.util.Optional;

import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.GraphDto;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.service.GraphOrchestratorService;
import com.example.demo.service.GraphService;

@RestController
@RequestMapping("/api/graphs")
public class GraphController {

    private final GraphService graphService;
    private final GraphOrchestratorService graphOrchestratorService;

    public GraphController(GraphService graphService,
            GraphOrchestratorService graphOrchestratorService) {

        this.graphService = graphService;
        this.graphOrchestratorService = graphOrchestratorService;
    }

    // Create Knowledge Graph
    @PostMapping
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph savedGraph = graphService.createGraph(graph);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedGraph);
    }

    // Get User Graphs
    @GetMapping("/my")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<KnowledgeGraph>> getMyGraphs(
            @RequestParam Long ownerId,
            Pageable pageable) {

        return ResponseEntity.ok(
                graphService.getMyGraphs(ownerId, pageable));
    }

    // Public Graphs
    @GetMapping("/public")
    public ResponseEntity<Page<KnowledgeGraph>> getPublicGraphs(
            Pageable pageable) {

        return ResponseEntity.ok(
                graphService.getPublicGraphs(pageable));
    }

    // Search Graphs
    @GetMapping("/search")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<KnowledgeGraph>> searchGraphs(
            Pageable pageable) {

        return ResponseEntity.ok(
                graphService.searchGraphs(pageable));
    }

    // Get Single Graph
    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<KnowledgeGraph> getGraphById(
            @PathVariable Long id) {

        Optional<KnowledgeGraph> graph =
                graphService.getGraphById(id);

        return graph.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update Graph
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody GraphDto dto) {

        return ResponseEntity.ok(
                graphService.updateGraph(id, dto));
    }

    // Delete Graph
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                graphService.deleteGraph(id));
    }

    // Calculate Complexity
    @PostMapping("/{id}/calculate-complexity")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<Double> calculateComplexity(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                graphOrchestratorService.calculateComplexity(id));
    }

    // User Activity
    @GetMapping("/activity")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> getUserActivity() {

        return ResponseEntity.ok("User activity logs");
    }

    // Admin Activity
    @GetMapping("/activity/all")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<String> getAllActivity() {

        return ResponseEntity.ok("All platform activity logs");
    }
}