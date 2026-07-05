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

    // Get all graphs
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<KnowledgeGraph>> getAllGraphs(Pageable pageable) {

        return ResponseEntity.ok(graphService.getAllGraphs(pageable));
    }

    // Get graphs of a particular owner
    @GetMapping("/my")
    @PreAuthorize("hasRole('DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> getMyGraphs(
            @RequestParam Long ownerId,
            Pageable pageable) {

        return ResponseEntity.ok(
                graphService.getMyGraphs(ownerId, pageable));
    }

    // Get public graphs
    @GetMapping("/public")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> getPublicGraphs(Pageable pageable) {

        return ResponseEntity.ok(
                graphService.getPublicGraphs(pageable));
    }

    // Search graphs
    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> search(Pageable pageable) {

        return ResponseEntity.ok(
                graphService.searchGraphs(pageable));
    }

    // Get graph by id
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<KnowledgeGraph> getGraphById(
            @PathVariable Long id) {

        Optional<KnowledgeGraph> graph =
                graphService.getGraphById(id);

        return graph.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create graph
    @PostMapping
    @PreAuthorize("hasRole('DOMAIN')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph savedGraph =
                graphService.createGraph(graph);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedGraph);
    }

    // Update graph
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DOMAIN')")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody GraphDto dto) {

        KnowledgeGraph updatedGraph =
                graphService.updateGraph(id, dto);

        return ResponseEntity.ok(updatedGraph);
    }

    // Delete graph
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {

        String message = graphService.deleteGraph(id);

        return ResponseEntity.ok(message);
    }

    // Calculate complexity
    @PostMapping("/{id}/calculate-complexity")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Double> calculateComplexity(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                graphService.calculateComplexity(id));
    }

    // User activity
    @GetMapping("/activity")
    @PreAuthorize("hasRole('DOMAIN')")
    public ResponseEntity<String> activity() {

        return ResponseEntity.ok("User activity logs");
    }

    // Admin activity
    @GetMapping("/activity/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> allActivity() {

        return ResponseEntity.ok("All platform activity logs");
    }
}