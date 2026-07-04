package com.example.demo.controller;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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

    // GET /
    @GetMapping
    public Page<KnowledgeGraph> getAllGraphs(Pageable pageable) {
        return graphService.getAllGraphs(pageable);
    }

    // GET /my
    @GetMapping("/my")
    public Page<KnowledgeGraph> getMyGraphs(
            @RequestParam Long ownerId,
            Pageable pageable) {

        return graphService.getMyGraphs(ownerId, pageable);
    }

    // GET /public
    @GetMapping("/public")
    public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
        return graphService.getPublicGraphs(pageable);
    }

    // GET /search
    @GetMapping("/search")
    public Page<KnowledgeGraph> search(Pageable pageable) {
        return graphService.searchGraphs(pageable);
    }

    // GET /{id}
    @GetMapping("/{id}")
    public ResponseEntity<KnowledgeGraph> getGraph(@PathVariable Long id) {

        Optional<KnowledgeGraph> graph = graphService.getGraphById(id);

        return graph.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /
    @PostMapping
    public ResponseEntity<KnowledgeGraph> createGraph(
            @RequestBody KnowledgeGraph graph) {

        return new ResponseEntity<>(
                graphService.createGraph(graph),
                HttpStatus.CREATED);
    }

    // PUT /{id}
    @PutMapping("/{id}")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @RequestBody GraphDto dto) {

        return ResponseEntity.ok(
                graphService.updateGraph(id, dto));
    }

    // DELETE /{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                graphService.deleteGraph(id));
    }

    // POST /{id}/calculate-complexity
    @PostMapping("/{id}/calculate-complexity")
    public ResponseEntity<Double> calculateComplexity(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                graphService.calculateComplexity(id));
    }

    // GET /activity
    @GetMapping("/activity")
    public ResponseEntity<String> activity() {

        return ResponseEntity.ok("User activity logs");
    }

    // GET /activity/all
    @GetMapping("/activity/all")
    public ResponseEntity<String> allActivity() {

        return ResponseEntity.ok("All platform activity logs");
    }

}