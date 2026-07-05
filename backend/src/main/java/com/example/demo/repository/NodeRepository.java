package com.example.demo.repository;

import com.example.demo.entity.Node;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NodeRepository extends JpaRepository<Node, Long> {

    List<Node> findByLabel(String label);

    List<Node> findByKnowledgeGraphId(Long knowledgeGraphId);

    List<Node> findByXPosition(Double xPosition);

    List<Node> findByYPosition(Double yPosition);

    
    long countByKnowledgeGraphId(Long knowledgeGraphId);
}