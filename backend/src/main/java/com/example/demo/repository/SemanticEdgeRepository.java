package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.SemanticEdge;

@Repository
public interface SemanticEdgeRepository extends JpaRepository<SemanticEdge, Long> {

    List<SemanticEdge> findAllByGraphId(Long graphId);

}