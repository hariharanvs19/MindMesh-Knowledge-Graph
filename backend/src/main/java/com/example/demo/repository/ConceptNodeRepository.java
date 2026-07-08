package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.Node;

@Repository
public interface ConceptNodeRepository extends JpaRepository<Node, Long> {

    List<Node> findByLabel(String label);

    List<Node> findByKnowledgeGraph_Id(Long knowledgeGraphId);

    long countByKnowledgeGraph_Id(Long knowledgeGraphId);

}