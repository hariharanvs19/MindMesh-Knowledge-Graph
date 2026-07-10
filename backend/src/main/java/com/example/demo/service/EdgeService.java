package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dto.EdgeDto;
import com.example.demo.entity.SematicEdge;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.repository.SemanticEdgeRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.repository.ConceptNodeRepository;
@Service
public class EdgeService {

    private final SemanticEdgeRepository edgeRepository;
    private final KnowledgeGraphRepository graphRepository;
    private final ConceptNodeRepository nodeRepository;

    public EdgeService(SemanticEdgeRepository edgeRepository,
                       KnowledgeGraphRepository graphRepository,
                       ConceptNodeRepository nodeRepository) {
        this.edgeRepository = edgeRepository;
        this.graphRepository = graphRepository;
        this.nodeRepository = nodeRepository;
    }

    // Create Edge
    public SematicEdge createEdge(EdgeDto dto) {

        // Check whether graph exists
        KnowledgeGraph graph = graphRepository.findById(dto.getGraphId())
                .orElseThrow(() -> new RuntimeException("Knowledge Graph not found"));

        // Validate source node
        nodeRepository.findById(dto.getSourceNodeId())
                .orElseThrow(() -> new RuntimeException("Source Node not found"));

        // Validate target node
        nodeRepository.findById(dto.getTargetNodeId())
                .orElseThrow(() -> new RuntimeException("Target Node not found"));

        SematicEdge edge = new SematicEdge();

        edge.setKnowledgeGraph(graph);
        edge.setSourceNodeId(dto.getSourceNodeId());
        edge.setTargetNodeId(dto.getTargetNodeId());
        edge.setRelationshipType(dto.getRelationshipType());

        return edgeRepository.save(edge);
    }

    // Get all edges of a graph
    public List<SematicEdge> getEdgesByGraph(Long graphId) {
        return edgeRepository.findByKnowledgeGraph_Id(graphId);
    }

}