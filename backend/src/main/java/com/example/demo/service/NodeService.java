package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entity.ConceptNode;
import com.example.demo.repository.ConceptNodeRepository;

@Service
public class NodeService {

    private final ConceptNodeRepository nodeRepository;

    public NodeService(ConceptNodeRepository nodeRepository) {
        this.nodeRepository = nodeRepository;
    }

    // Retrieve all nodes of a graph
    public List<ConceptNode> getNodesByGraph(Long graphId) {
        return nodeRepository.findByKnowledgeGraph_Id(graphId);
    }

    // Validate node layout and offset overlapping nodes
    public List<ConceptNode> validateLayout(Long graphId) {

        List<ConceptNode> nodes = nodeRepository.findByKnowledgeGraph_Id(graphId);

        for (int i = 0; i < nodes.size(); i++) {

            ConceptNode node1 = nodes.get(i);

            for (int j = i + 1; j < nodes.size(); j++) {

                ConceptNode node2 = nodes.get(j);

                if (node1.getXPosition().equals(node2.getXPosition())
                        && node1.getYPosition().equals(node2.getYPosition())) {

                    node2.setXPosition(node2.getXPosition() + 20);
                    node2.setYPosition(node2.getYPosition() + 20);

                    nodeRepository.save(node2);
                }
            }
        }

        return nodes;
    }

}