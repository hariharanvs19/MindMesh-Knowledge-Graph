package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.EdgeDto;
import com.example.demo.entity.SematicEdge;
import com.example.demo.service.EdgeService;

@RestController
@RequestMapping("/api/edges")
public class EdgeController {

    private final EdgeService edgeService;

    public EdgeController(EdgeService edgeService) {
        this.edgeService = edgeService;
    }

    @PostMapping
    public ResponseEntity<SematicEdge> createEdge(@RequestBody EdgeDto dto) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(edgeService.createEdge(dto));
    }

    @GetMapping("/graph/{graphId}")
    public ResponseEntity<List<SematicEdge>> getEdgesByGraph(
            @PathVariable Long graphId) {

        return ResponseEntity.ok(
                edgeService.getEdgesByGraph(graphId));
    }
}