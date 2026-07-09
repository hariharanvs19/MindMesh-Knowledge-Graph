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

    // POST /api/graphs → 201 Created
    @PostMapping
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {
        KnowledgeGraph created = graphService.createGraph(graph);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // GET /api/graphs → 200 OK
    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<KnowledgeGraph>> getAllGraphs(Pageable pageable) {
        return ResponseEntity.ok(graphService.getAllGraphs(pageable));
    }

    // GET /api/graphs/{id} → 200 OK or 404
    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<KnowledgeGraph> getGraphById(@PathVariable Long id) {
        KnowledgeGraph graph = graphService.getGraphById(id)
                .orElseThrow(() -> new ResourceNotFoundException(id));
        return ResponseEntity.ok(graph);
    }

    // PUT /api/graphs/{id} → 200 OK
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody GraphDto dto) {
        return ResponseEntity.ok(graphService.updateGraph(id, dto));
    }

    // DELETE /api/graphs/{id} → 200 OK, plain text
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<String> deleteGraph(@PathVariable Long id) {
        String message = graphService.deleteGraph(id);
        // Ensure plain text response, not JSON
        return ResponseEntity.ok().body(message);
    }

    // GET /api/graphs/my → 200 OK
    @GetMapping("/my")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<KnowledgeGraph>> getMyGraphs(
            @RequestParam Long ownerId,
            Pageable pageable) {
        return ResponseEntity.ok(graphService.getMyGraphs(ownerId, pageable));
    }

    // GET /api/graphs/public → 200 OK
    @GetMapping("/public")
    public ResponseEntity<Page<KnowledgeGraph>> getPublicGraphs(Pageable pageable) {
        return ResponseEntity.ok(graphService.getPublicGraphs(pageable));
    }

    // GET /api/graphs/search → 200 OK
    @GetMapping("/search")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<KnowledgeGraph>> searchGraphs(Pageable pageable) {
        return ResponseEntity.ok(graphService.searchGraphs(pageable));
    }

    // POST /api/graphs/{id}/calculate-complexity → 200 OK
    @PostMapping("/{id}/calculate-complexity")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<Double> calculateComplexity(@PathVariable Long id) {
        return ResponseEntity.ok(orchestratorService.calculateComplexity(id));
    }

    // GET /api/graphs/activity → 200 OK
    @GetMapping("/activity")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> getMyActivity() {
        return ResponseEntity.ok(activityLogService.getCurrentUserActivities());
    }

    // GET /api/graphs/activity/all → 200 OK
    @GetMapping("/activity/all")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<?> getAllActivities() {
        return ResponseEntity.ok(activityLogService.getAllActivities());
    }
}
