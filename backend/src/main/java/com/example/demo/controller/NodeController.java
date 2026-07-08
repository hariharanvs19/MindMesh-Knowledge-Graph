// package com.example.demo.controller;

// import java.util.List;

// import org.springframework.web.bind.annotation.*;

// import com.example.demo.entity.Node;
// import com.example.demo.service.NodeService;

// @RestController
// @RequestMapping("/api/nodes")
// public class NodeController {

//     private final NodeService nodeService;

//     public NodeController(NodeService nodeService) {
//         this.nodeService = nodeService;
//     }

//     // Validate node layout
//     @PostMapping("/validate-layout/{graphId}")
//     public List<Node> validateLayout(@PathVariable Long graphId) {
//         return nodeService.validateLayout(graphId);
//     }

//     // Get all nodes of a graph
//     @GetMapping("/graph/{graphId}")
//     public List<Node> getNodesByGraph(@PathVariable Long graphId) {
//         return nodeService.getNodesByGraph(graphId);
//     }

// }