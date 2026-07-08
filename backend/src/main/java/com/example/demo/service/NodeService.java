// package com.example.demo.service;

// import java.util.List;

// import org.springframework.stereotype.Service;

// import com.example.demo.entity.Node;
// import com.example.demo.repository.NodeRepository;

// @Service
// public class NodeService {

//     private final NodeRepository nodeRepository;

//     public NodeService(NodeRepository nodeRepository) {
//         this.nodeRepository = nodeRepository;
//     }

//     // Retrieve all nodes of a graph
//     public List<Node> getNodesByGraph(Long graphId) {
//         return nodeRepository.findByKnowledgeGraph_Id(graphId);
//     }

//     // Validate node layout and offset overlapping nodes
//     public List<Node> validateLayout(Long graphId) {

//         List<Node> nodes = nodeRepository.findByKnowledgeGraph_Id(graphId);

//         for (int i = 0; i < nodes.size(); i++) {

//             Node node1 = nodes.get(i);

//             for (int j = i + 1; j < nodes.size(); j++) {

//                 Node node2 = nodes.get(j);

//                 if (node1.getXPosition().equals(node2.getXPosition())
//                         && node1.getYPosition().equals(node2.getYPosition())) {

//                     node2.setXPosition(node2.getXPosition() + 20);
//                     node2.setYPosition(node2.getYPosition() + 20);

//                     nodeRepository.save(node2);
//                 }
//             }
//         }

//         return nodes;
//     }

// }