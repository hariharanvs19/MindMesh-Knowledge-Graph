package com.example.demo.controller;

import com.example.demo.entity.ConceptNode;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.service.SpatialLogicService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/nodes")
public class NodeController {

    private final ConceptNodeRepository nodeRepository;
    private final SpatialLogicService spatialLogicService;

    public NodeController(ConceptNodeRepository nodeRepository, SpatialLogicService spatialLogicService) {
        this.nodeRepository = nodeRepository;
        this.spatialLogicService = spatialLogicService;
    }

    @GetMapping("/graph/{graphId}")
    public ResponseEntity<List<ConceptNode>> getNodesByGraph(@PathVariable Long graphId) {
        List<ConceptNode> nodes = nodeRepository.findAllByGraphId(graphId);
        return ResponseEntity.ok(nodes);
    }

    @PostMapping("/validate-layout/{graphId}")
    public ResponseEntity<Map<String, String>> validateLayout(@PathVariable Long graphId) {
        spatialLogicService.validateAndOffsetNodes(graphId);
        return ResponseEntity.ok(Map.of("message", "Node layout realignment completed successfully."));
    }
}
