package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.KnowledgeGraph;

@Repository
public interface KnowledgeGraphRepository extends JpaRepository<KnowledgeGraph,Long> {
page<>
    
}
