// package com.example.demo.controller;

// import java.util.List;

// import org.springframework.web.bind.annotation.*;

// import com.example.demo.dto.EdgeDto;
// import com.example.demo.entity.Edge;
// import com.example.demo.service.EdgeService;

// @RestController
// @RequestMapping("/api/edges")
// public class EdgeController {

//     private final EdgeService edgeService;

//     public EdgeController(EdgeService edgeService) {
//         this.edgeService = edgeService;
//     }

//     // Create a new edge
//     @PostMapping
//     public Edge createEdge(@RequestBody EdgeDto dto) {
//         return edgeService.createEdge(dto);
//     }

//     // Get all edges of a graph
//     @GetMapping("/graph/{graphId}")
//     public List<Edge> getEdgesByGraph(@PathVariable Long graphId) {
//         return edgeService.getEdgesByGraph(graphId);
//     }

// }