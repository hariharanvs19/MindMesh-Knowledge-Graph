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
public class GraphController {

    private final GraphOrchestratorService graphOrchestratorService;

    public GraphController(GraphOrchestratorService graphOrchestratorService) {
        this.graphOrchestratorService = graphOrchestratorService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {

        return ResponseEntity.ok(
                graphOrchestratorService.getAllGraphs());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<KnowledgeGraph> getGraphById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                graphOrchestratorService.getGraphById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {

        return new ResponseEntity<>(
                graphOrchestratorService.createGraph(graph),
                HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody KnowledgeGraph graph) {

        return ResponseEntity.ok(
                graphOrchestratorService.updateGraph(id, graph));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {

        graphOrchestratorService.deleteGraph(id);

        return ResponseEntity.ok(
                "KnowledgeGraph deleted successfully.");
    }
}