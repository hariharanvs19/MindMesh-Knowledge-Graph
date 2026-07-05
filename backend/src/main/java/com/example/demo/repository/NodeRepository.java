package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.Node;

@Repository
public interface NodeRepository extends JpaRepository<Node, Long> {

    List<Node> findByLabel(String label);

    // Correct
    List<Node> findByKnowledgeGraph_Id(Long knowledgeGraphId);

    List<Node> findByXPosition(Double xPosition);

    List<Node> findByYPosition(Double yPosition);

    // Correct
    long countByKnowledgeGraph_Id(Long knowledgeGraphId);

}