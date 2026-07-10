package com.example.demo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.SemanticEdge;
import com.example.demo.repository.SemanticEdgeRepository;

@RestController
@RequestMapping("/api/edges")
@CrossOrigin(origins = "*")
public class EdgeController {

    private final SemanticEdgeRepository semanticEdgeRepository;

    public EdgeController(SemanticEdgeRepository semanticEdgeRepository) {
        this.semanticEdgeRepository = semanticEdgeRepository;
    }

    // GET : Retrieve all edges of a graph
    @GetMapping("/graph/{graphId}")
    public ResponseEntity<List<SemanticEdge>> getEdgesByGraph(
            @PathVariable Long graphId) {

        List<SemanticEdge> edges =
                semanticEdgeRepository.findAllByGraphId(graphId);

        return ResponseEntity.ok(edges);
    }

    // POST : Create a new edge
    @PostMapping
    public ResponseEntity<SemanticEdge> createEdge(
            @RequestBody SemanticEdge edge) {

        SemanticEdge savedEdge =
                semanticEdgeRepository.save(edge);

        return ResponseEntity.ok(savedEdge);
    }

}