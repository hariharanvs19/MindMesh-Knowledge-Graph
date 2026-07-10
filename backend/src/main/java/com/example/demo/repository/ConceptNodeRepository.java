package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.ConceptNode;

@Repository
public interface ConceptNodeRepository extends JpaRepository<ConceptNode, Long> {

    List<ConceptNode> findAllByGraphId(Long graphId);

}