package com.example.demo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.ConceptNode;
import com.example.demo.repository.ConceptNodeRepository;
import com.example.demo.service.SpatialLogicService;

@RestController
@RequestMapping("/api/nodes")
@CrossOrigin(origins = "*")
public class NodeController {

    private final ConceptNodeRepository conceptNodeRepository;
    private final SpatialLogicService spatialLogicService;

    public NodeController(ConceptNodeRepository conceptNodeRepository,
                          SpatialLogicService spatialLogicService) {
        this.conceptNodeRepository = conceptNodeRepository;
        this.spatialLogicService = spatialLogicService;
    }

    // ======================================================
    // GET : /api/nodes/graph/{graphId}
    // Returns all nodes belonging to a graph
    // ======================================================
    @GetMapping("/graph/{graphId}")
    public ResponseEntity<List<ConceptNode>> getNodesByGraph(
            @PathVariable Long graphId) {

        List<ConceptNode> nodes =
                conceptNodeRepository.findAllByGraphId(graphId);

        return ResponseEntity.ok(nodes);
    }

    // ======================================================
    // POST : /api/nodes/validate-layout/{graphId}
    // Validates overlapping node coordinates
    // ======================================================
    @PostMapping("/validate-layout/{graphId}")
    public ResponseEntity<String> validateLayout(
            @PathVariable Long graphId) {

        spatialLogicService.validateAndOffsetNodes(graphId);

        return ResponseEntity.ok(
                "Node layout validated successfully.");
    }

    // ======================================================
    // POST : /api/nodes
    // Create a new concept node
    // ======================================================
    @PostMapping
    public ResponseEntity<ConceptNode> createNode(
            @RequestBody ConceptNode node) {

        ConceptNode savedNode =
                conceptNodeRepository.save(node);

        return ResponseEntity.ok(savedNode);
    }

    // ======================================================
    // GET : /api/nodes/{id}
    // Get node by id
    // ======================================================
    @GetMapping("/{id}")
    public ResponseEntity<ConceptNode> getNodeById(
            @PathVariable Long id) {

        ConceptNode node = conceptNodeRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Node not found"));

        return ResponseEntity.ok(node);
    }

    // ======================================================
    // PUT : /api/nodes/{id}
    // Update node
    // ======================================================
    @PutMapping("/{id}")
    public ResponseEntity<ConceptNode> updateNode(
            @PathVariable Long id,
            @RequestBody ConceptNode updatedNode) {

        ConceptNode existingNode = conceptNodeRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Node not found"));

        existingNode.setLabel(updatedNode.getLabel());
        existingNode.setContentType(updatedNode.getContentType());
        existingNode.setRawContent(updatedNode.getRawContent());
        existingNode.setXCoordinate(updatedNode.getXCoordinate());
        existingNode.setYCoordinate(updatedNode.getYCoordinate());
        existingNode.setColorHex(updatedNode.getColorHex());

        ConceptNode savedNode =
                conceptNodeRepository.save(existingNode);

        return ResponseEntity.ok(savedNode);
    }

    // ======================================================
    // DELETE : /api/nodes/{id}
    // Delete node
    // ======================================================
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteNode(
            @PathVariable Long id) {

        ConceptNode node = conceptNodeRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Node not found"));

        conceptNodeRepository.delete(node);

        return ResponseEntity.ok("ConceptNode deleted successfully.");
    }

}