// package com.example.demo.service;

// import java.util.Optional;

// import org.springframework.data.domain.Page;
// import org.springframework.data.domain.Pageable;

// import com.example.demo.dto.GraphDto;
// import com.example.demo.entity.KnowledgeGraph;

// public interface GraphService {

//     KnowledgeGraph createGraph(KnowledgeGraph graph);

//     Page<KnowledgeGraph> getAllGraphs(Pageable pageable);

//     Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable);

//     Page<KnowledgeGraph> getPublicGraphs(Pageable pageable);

//     Page<KnowledgeGraph> searchGraphs(Pageable pageable);

//     Optional<KnowledgeGraph> getGraphById(Long id);

//     KnowledgeGraph updateGraph(Long id, GraphDto dto);

//     String deleteGraph(Long id);
// }