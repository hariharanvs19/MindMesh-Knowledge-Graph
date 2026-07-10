package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.SematicEdge;

@Repository
public interface SemanticEdgeRepository extends JpaRepository<SematicEdge, Long> {

    List<SematicEdge> findByKnowledgeGraph_Id(Long knowledgeGraphId);

    List<SematicEdge> findBySourceNodeId(Long sourceNodeId);

    List<SematicEdge> findByTargetNodeId(Long targetNodeId);

    List<SematicEdge> findByRelationshipType(String relationshipType);

    long countByKnowledgeGraph_Id(Long knowledgeGraphId);

}