package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.Edge;

@Repository
public interface SemanticEdgeRepository extends JpaRepository<Edge, Long> {

    List<Edge> findByKnowledgeGraph_Id(Long knowledgeGraphId);

    List<Edge> findBySourceNodeId(Long sourceNodeId);

    List<Edge> findByTargetNodeId(Long targetNodeId);

    List<Edge> findByRelationshipType(String relationshipType);

    long countByKnowledgeGraph_Id(Long knowledgeGraphId);

}