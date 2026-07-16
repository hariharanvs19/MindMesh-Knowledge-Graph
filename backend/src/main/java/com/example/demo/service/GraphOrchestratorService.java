package com.example.demo.service;

import com.example.demo.entity.KnowledgeGraph;
import org.springframework.data.domain.Page;

import java.util.List;

public interface GraphOrchestratorService {

    List<KnowledgeGraph> getAllGraphs();

    Page<KnowledgeGraph> getPublicGraphs();

    KnowledgeGraph getGraphById(Long id);

    KnowledgeGraph createGraph(KnowledgeGraph graph);

    KnowledgeGraph updateGraph(Long id, KnowledgeGraph graph);

    String deleteGraph(Long id);

    Double calculateComplexity(Long graphId);
}