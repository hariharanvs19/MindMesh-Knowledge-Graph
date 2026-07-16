package com.example.demo.controller;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.service.GraphOrchestratorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/graphs")
@CrossOrigin(origins = "*")
public class GraphController {

    private final GraphOrchestratorService graphOrchestratorService;

    public GraphController(GraphOrchestratorService graphOrchestratorService) {
        this.graphOrchestratorService = graphOrchestratorService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {

        List<KnowledgeGraph> graphs =
                graphOrchestratorService.getAllGraphs();

        return ResponseEntity.ok(graphs);
    }

    // ******** ADD THIS METHOD ********
    @GetMapping("/public")
    @PreAuthorize("permitAll()")
    public ResponseEntity<List<KnowledgeGraph>> getPublicGraphs() {

        List<KnowledgeGraph> graphs =
                graphOrchestratorService.getPublicGraphs();

        return ResponseEntity.ok(graphs);
    }
    // ********************************

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<KnowledgeGraph> getGraphById(
            @PathVariable Long id) {

        KnowledgeGraph graph =
                graphOrchestratorService.getGraphById(id);

        return ResponseEntity.ok(graph);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph savedGraph =
                graphOrchestratorService.createGraph(graph);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedGraph);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph updatedGraph =
                graphOrchestratorService.updateGraph(id, graph);

        return ResponseEntity.ok(updatedGraph);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {

        String message =
                graphOrchestratorService.deleteGraph(id);

        return ResponseEntity.ok(message);
    }
}