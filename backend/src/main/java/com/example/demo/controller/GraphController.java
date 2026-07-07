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
import com.example.demo.service.GraphService;

@RestController
@RequestMapping("/api/graphs")
public class GraphController {

    private final GraphService graphService;

    public GraphController(GraphService graphService) {
        this.graphService = graphService;
    }

    // ==========================================================
    // GET ALL GRAPHS
    // GET /api/graphs
    // Access : Authenticated
    // ==========================================================
    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<KnowledgeGraph>> getAllGraphs(Pageable pageable) {
        return ResponseEntity.ok(graphService.getAllGraphs(pageable));
    }

    // ==========================================================
    // GET MY GRAPHS
    // GET /api/graphs/my
    // Access : Authenticated
    // ==========================================================
    @GetMapping("/my")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<KnowledgeGraph>> getMyGraphs(
            @RequestParam Long ownerId,
            Pageable pageable) {

        return ResponseEntity.ok(graphService.getMyGraphs(ownerId, pageable));
    }

    // ==========================================================
    // GET PUBLIC GRAPHS
    // GET /api/graphs/public
    // Access : Public
    // ==========================================================
    @GetMapping("/public")
    public ResponseEntity<Page<KnowledgeGraph>> getPublicGraphs(Pageable pageable) {
        return ResponseEntity.ok(graphService.getPublicGraphs(pageable));
    }

    // ==========================================================
    // SEARCH
    // GET /api/graphs/search
    // ==========================================================
    @GetMapping("/search")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<KnowledgeGraph>> searchGraphs(Pageable pageable) {
        return ResponseEntity.ok(graphService.searchGraphs(pageable));
    }

    // ==========================================================
    // GET GRAPH BY ID
    // GET /api/graphs/{id}
    // ==========================================================
    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<KnowledgeGraph> getGraphById(@PathVariable Long id) {

        Optional<KnowledgeGraph> graph = graphService.getGraphById(id);

        return graph.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ==========================================================
    // CREATE GRAPH
    // POST /api/graphs
    // ==========================================================
    @PostMapping
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph savedGraph = graphService.createGraph(graph);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedGraph);
    }

    // ==========================================================
    // UPDATE GRAPH
    // PUT /api/graphs/{id}
    // ==========================================================
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody GraphDto dto) {

        KnowledgeGraph updatedGraph = graphService.updateGraph(id, dto);

        return ResponseEntity.ok(updatedGraph);
    }

    // ==========================================================
    // DELETE GRAPH
    // DELETE /api/graphs/{id}
    // ==========================================================
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<String> deleteGraph(@PathVariable Long id) {

        String response = graphService.deleteGraph(id);

        return ResponseEntity.ok(response);
    }

    // ==========================================================
    // CALCULATE COMPLEXITY
    // POST /api/graphs/{id}/calculate-complexity
    // ==========================================================
    @PostMapping("/{id}/calculate-complexity")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<Double> calculateComplexity(
            @PathVariable Long id) {

        return ResponseEntity.ok(graphService.calculateComplexity(id));
    }

    // ==========================================================
    // USER ACTIVITY
    // GET /api/graphs/activity
    // ==========================================================
    @GetMapping("/activity")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> getUserActivity() {

        return ResponseEntity.ok("User activity logs");
    }

    // ==========================================================
    // ALL ACTIVITY
    // GET /api/graphs/activity/all
    // ==========================================================
    @GetMapping("/activity/all")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<String> getAllActivity() {

        return ResponseEntity.ok("All platform activity logs");
    }
}