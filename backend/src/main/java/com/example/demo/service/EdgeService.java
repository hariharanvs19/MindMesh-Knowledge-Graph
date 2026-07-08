// package com.example.demo.service;

// import java.util.List;

// import org.springframework.stereotype.Service;

// import com.example.demo.dto.EdgeDto;
// import com.example.demo.entity.Edge;
// import com.example.demo.entity.KnowledgeGraph;
// import com.example.demo.repository.EdgeRepository;
// import com.example.demo.repository.KnowledgeGraphRepository;
// import com.example.demo.repository.NodeRepository;

// @Service
// public class EdgeService {

//     private final EdgeRepository edgeRepository;
//     private final KnowledgeGraphRepository graphRepository;
//     private final NodeRepository nodeRepository;

//     public EdgeService(EdgeRepository edgeRepository,
//                        KnowledgeGraphRepository graphRepository,
//                        NodeRepository nodeRepository) {
//         this.edgeRepository = edgeRepository;
//         this.graphRepository = graphRepository;
//         this.nodeRepository = nodeRepository;
//     }

//     // Create Edge
//     public Edge createEdge(EdgeDto dto) {

//         // Check whether graph exists
//         KnowledgeGraph graph = graphRepository.findById(dto.getGraphId())
//                 .orElseThrow(() -> new RuntimeException("Knowledge Graph not found"));

//         // Validate source node
//         nodeRepository.findById(dto.getSourceNodeId())
//                 .orElseThrow(() -> new RuntimeException("Source Node not found"));

//         // Validate target node
//         nodeRepository.findById(dto.getTargetNodeId())
//                 .orElseThrow(() -> new RuntimeException("Target Node not found"));

//         Edge edge = new Edge();

//         edge.setKnowledgeGraph(graph);
//         edge.setSourceNodeId(dto.getSourceNodeId());
//         edge.setTargetNodeId(dto.getTargetNodeId());
//         edge.setRelationshipType(dto.getRelationshipType());

//         return edgeRepository.save(edge);
//     }

//     // Get all edges of a graph
//     public List<Edge> getEdgesByGraph(Long graphId) {
//         return edgeRepository.findByKnowledgeGraph_Id(graphId);
//     }

// }