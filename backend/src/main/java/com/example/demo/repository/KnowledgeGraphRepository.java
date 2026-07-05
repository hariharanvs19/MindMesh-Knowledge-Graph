package com.example.demo.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.KnowledgeGraph;

@Repository
public interface KnowledgeGraphRepository extends JpaRepository<KnowledgeGraph, Long> {

    Page<KnowledgeGraph> findByOwner_Id(Long ownerId, Pageable pageable);

    Page<KnowledgeGraph> findByIsPublicTrue(Pageable pageable);

    @Query("SELECT kg FROM KnowledgeGraph kg WHERE kg.isPublic = true")
    Page<KnowledgeGraph> findAllPublicGraphs(Pageable pageable);

    boolean existsByOwner_IdAndTitleIgnoreCase(Long ownerId, String title);
}