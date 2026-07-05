package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dto.EdgeDto;
import com.example.demo.entity.Edge;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.entity.Node;
import com.example.demo.repository.EdgeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.NodeRepository;

@Service
public class EdgeService {

    private final EdgeRepository edgeRepository;
    private final NodeRepository nodeRepository;
    private final KnowledgeGraphRepository graphRepository;

    public EdgeService(EdgeRepository edgeRepository,
                       NodeRepository nodeRepository,
                       KnowledgeGraphRepository graphRepository) {

        this.edgeRepository = edgeRepository;
        this.nodeRepository = nodeRepository;
        this.graphRepository = graphRepository;
    }

    // Create Edge
    public Edge createEdge(EdgeDto dto) {

        KnowledgeGraph graph = graphRepository.findById(dto.getGraphId())
                .orElseThrow(() -> new RuntimeException("Graph not found"));

        Node source = nodeRepository.findById(dto.getSourceNodeId())
                .orElseThrow(() -> new RuntimeException("Source node not found"));

        Node target = nodeRepository.findById(dto.getTargetNodeId())
                .orElseThrow(() -> new RuntimeException("Target node not found"));

        Edge edge = new Edge();

        edge.setKnowledgeGraph(graph);
        edge.setSourceNode(source);
        edge.setTargetNode(target);
        edge.setRelationshipType(dto.getRelationshipType());

        return edgeRepository.save(edge);
    }

    // Retrieve edges by graph
    public List<Edge> getEdgesByGraph(Long graphId) {

        return edgeRepository.findByKnowledgeGraphId(graphId);
    }

}