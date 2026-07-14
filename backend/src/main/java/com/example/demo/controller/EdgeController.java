package com.example.demo.controller;

import com.example.demo.entity.SemanticEdge;
import com.example.demo.repository.SemanticEdgeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/edges")
public class EdgeController {

    private final SemanticEdgeRepository edgeRepository;

    public EdgeController(SemanticEdgeRepository edgeRepository) {
        this.edgeRepository = edgeRepository;
    }

    @GetMapping("/graph/{graphId}")
    public ResponseEntity<List<SemanticEdge>> getEdgesByGraph(@PathVariable Long graphId) {
        List<SemanticEdge> edges = edgeRepository.findAllByGraphId(graphId);
        return ResponseEntity.ok(edges);
    }

    @PostMapping
    public ResponseEntity<SemanticEdge> createEdge(@RequestBody SemanticEdge edge) {
        SemanticEdge savedEdge = edgeRepository.save(edge);
        return ResponseEntity.ok(savedEdge);
    }
}
