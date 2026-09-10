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
public class GraphController {

    private final GraphOrchestratorService graphOrchestratorService;

    public GraphController(
            GraphOrchestratorService graphOrchestratorService) {

        this.graphOrchestratorService =
                graphOrchestratorService;
    }


    // ============================================================
    // GET ALL GRAPHS
    // ============================================================

    @GetMapping
    @PreAuthorize(
            "hasAuthority('ADMIN') or " +
            "hasAnyAuthority('RESEARCH_STRATEGIST','VIEW_ANALYST')"
    )
    public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {

        return ResponseEntity.ok(
                graphOrchestratorService.getAllGraphs()
        );
    }


    // ============================================================
    // GET PUBLIC GRAPHS
    // ============================================================

    @GetMapping("/public")
    @PreAuthorize("permitAll()")
    public ResponseEntity<Page<KnowledgeGraph>> getPublicGraphs() {

        Page<KnowledgeGraph> graphs =
                graphOrchestratorService.getPublicGraphs();

        return ResponseEntity.ok(graphs);
    }


    // ============================================================
    // GET GRAPH BY ID
    // ============================================================

    @GetMapping("/{id}")
    @PreAuthorize(
            "hasAuthority('ADMIN') or " +
            "hasAnyAuthority('RESEARCH_STRATEGIST','VIEW_ANALYST')"
    )
    public ResponseEntity<KnowledgeGraph> getGraphById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                graphOrchestratorService.getGraphById(id)
        );
    }


    // ============================================================
    // CREATE GRAPH
    // ============================================================
    //
    // ADMIN                  -> ALLOWED
    // KNOWLEDGE_ARCHITECT    -> ALLOWED
    // RESEARCH_STRATEGIST    -> NOT ALLOWED
    // VIEW_ANALYST           -> NOT ALLOWED
    //
    // ============================================================

    @PostMapping
    @PreAuthorize(
            "hasAuthority('ADMIN') or " +
            "hasAuthority('KNOWLEDGE_ARCHITECT')"
    )
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph savedGraph =
                graphOrchestratorService.createGraph(graph);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedGraph);
    }


    // ============================================================
    // UPDATE GRAPH
    // ============================================================

    @PutMapping("/{id}")
    @PreAuthorize(
            "hasAuthority('ADMIN') or " +
            "hasAuthority('RESEARCH_STRATEGIST')"
    )
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph updatedGraph =
                graphOrchestratorService.updateGraph(
                        id,
                        graph
                );

        return ResponseEntity.ok(updatedGraph);
    }


    // ============================================================
    // DELETE GRAPH
    // ============================================================

    @DeleteMapping("/{id}")
    @PreAuthorize(
            "hasAuthority('ADMIN') or " +
            "hasAuthority('RESEARCH_STRATEGIST')"
    )
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                graphOrchestratorService.deleteGraph(id)
        );
    }
}