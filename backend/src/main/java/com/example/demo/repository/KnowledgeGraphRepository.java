package com.example.demo.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.KnowledgeGraph;

@Repository
public interface KnowledgeGraphRepository extends JpaRepository<KnowledgeGraph,Long> {
List<KnowledgeGraph> findByTitle(String title);
List<KnowledgeGraph> findByDomain(String domain);
List<KnowledgeGraph> findByOwnerId(Long ownerId);
List<KnowledgeGraph> findByIsPublicTrue();
List<KnowledgeGraph> findByCreateAtAfter(LocalDateTime date);
    
}
