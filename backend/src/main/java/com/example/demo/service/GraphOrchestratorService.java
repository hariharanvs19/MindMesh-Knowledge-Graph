package com.example.demo.service;

import com.example.demo.entity.KnowledgeGraph;

public interface GraphOrchestratorService {

    KnowledgeGraph createGraph(KnowledgeGraph graph);

    KnowledgeGraph calculateComplexity(Long graphId);
}