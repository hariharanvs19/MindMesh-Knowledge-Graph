package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Edge;
import com.example.demo.service.EdgeService;

@RestController
@RequestMapping("/api/edges")
public class EdgeController {

    private final EdgeService edgeService;

    public EdgeController(EdgeService edgeService) {
        this.edgeService = edgeService;
    }

    // Create semantic edge
    @PostMapping
    public ResponseEntity<Edge> createEdge(
            @RequestBody Edge edge) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(edgeService.createEdge(edge));
    }

    // Get all edges for graph
    @GetMapping("/graph/{graphId}")
    public ResponseEntity<List<Edge>> getEdgesByGraph(
            @PathVariable Long graphId) {

        return ResponseEntity.ok(
                edgeService.getEdgesByGraph(graphId));
    }
}