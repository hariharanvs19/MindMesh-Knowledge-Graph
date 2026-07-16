package com.example.demo.controller;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.service.GraphOrchestratorService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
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
        return ResponseEntity.ok(graphOrchestratorService.getAllGraphs());
    }

    @GetMapping("/public")
    @PreAuthorize("permitAll()")
    public ResponseEntity<Page<KnowledgeGraph>> getPublicGraphs() {

        Page<KnowledgeGraph> graphs =
                graphOrchestratorService.getPublicGraphs();

        return ResponseEntity.ok(graphs);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<KnowledgeGraph> getGraphById(@PathVariable Long id) {
        return ResponseEntity.ok(graphOrchestratorService.getGraphById(id));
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
    public ResponseEntity<String> deleteGraph(@PathVariable Long id) {

        return ResponseEntity.ok(
                graphOrchestratorService.deleteGraph(id));
    }
}