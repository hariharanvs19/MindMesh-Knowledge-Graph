package com.example.demo.controller;

import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.GraphDto;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.ActivityLogService;
import com.example.demo.service.GraphOrchestratorService;
import com.example.demo.service.GraphService;

@RestController
@RequestMapping("/api/graphs")
@CrossOrigin(origins = "*")
public class GraphController {

    private final GraphService graphService;
    private final GraphOrchestratorService orchestratorService;
    private final ActivityLogService activityLogService;

    public GraphController(
            GraphService graphService,
            GraphOrchestratorService orchestratorService,
            ActivityLogService activityLogService) {

        this.graphService = graphService;
        this.orchestratorService = orchestratorService;
        this.activityLogService = activityLogService;
    }

    // Create Graph
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph savedGraph = graphService.createGraph(graph);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedGraph);
    }

    // Get All Graphs
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> getAllGraphs(
            Pageable pageable) {

        return ResponseEntity.ok(
                graphService.getAllGraphs(pageable));
    }

    // Get My Graphs
    @GetMapping("/my")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> getMyGraphs(
            @RequestParam Long ownerId,
            Pageable pageable) {

        return ResponseEntity.ok(
                graphService.getMyGraphs(ownerId, pageable));
    }

    // Get Public Graphs
    @GetMapping("/public")
    @PreAuthorize("permitAll()")
    public ResponseEntity<Page<KnowledgeGraph>> getPublicGraphs(
            Pageable pageable) {

        return ResponseEntity.ok(
                graphService.getPublicGraphs(pageable));
    }

    // Search Graphs
    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> searchGraphs(
            Pageable pageable) {

        return ResponseEntity.ok(
                graphService.searchGraphs(pageable));
    }

    // Get Graph By Id
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<KnowledgeGraph> getGraphById(
            @PathVariable Long id) {

        KnowledgeGraph graph = graphService
                .getGraphById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));

        return ResponseEntity.ok(graph);
    }

    // Update Graph
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody GraphDto dto) {

        KnowledgeGraph updatedGraph =
                graphService.updateGraph(id, dto);

        return ResponseEntity.ok(updatedGraph);
    }

    // Delete Graph
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {

        String message = graphService.deleteGraph(id);

        return ResponseEntity.ok(message);
    }

    // Calculate Complexity
    @PostMapping("/{id}/calculate-complexity")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Double> calculateComplexity(
            @PathVariable Long id) {

        Double score = orchestratorService.calculateComplexity(id);

        return ResponseEntity.ok(score);
    }

    // Current User Activity
    @GetMapping("/activity")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<?> getMyActivity() {

        return ResponseEntity.ok(
                activityLogService.getCurrentUserActivities());
    }

    // All Activities
    @GetMapping("/activity/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllActivities() {

        return ResponseEntity.ok(
                activityLogService.getAllActivities());
    }
}