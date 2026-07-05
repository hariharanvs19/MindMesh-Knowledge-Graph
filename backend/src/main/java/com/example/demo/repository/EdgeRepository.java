package com.example.demo.repository;

import com.example.demo.entity.Edge;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EdgeRepository extends JpaRepository<Edge, Long> {

    List<Edge> findByKnowledgeGraphId(Long knowledgeGraphId);

    List<Edge> findBySourceNodeId(Long sourceNodeId);

    List<Edge> findByTargetNodeId(Long targetNodeId);

    List<Edge> findByRelationshipType(String relationshipType);

    long countByKnowledgeGraphId(Long knowledgeGraphId);
}