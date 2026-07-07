// package com.example.demo.service;

// import java.time.LocalDateTime;
// import java.util.Optional;

// import org.springframework.data.domain.Page;
// import org.springframework.data.domain.Pageable;
// import org.springframework.stereotype.Service;

// import com.example.demo.dto.GraphDto;
// import com.example.demo.entity.KnowledgeGraph;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.KnowledgeGraphRepository;

// @Service
// public class GraphService {

//     private final KnowledgeGraphRepository graphRepository;

//     public GraphService(KnowledgeGraphRepository graphRepository) {
//         this.graphRepository = graphRepository;
//     }

//     // Get all graphs
//     public Page<KnowledgeGraph> getAllGraphs(Pageable pageable) {
//         return graphRepository.findAll(pageable);
//     }

//     // Get user's graphs
//     public Page<KnowledgeGraph> getMyGraphs(Long ownerId, Pageable pageable) {
//         return graphRepository.findByOwner_Id(ownerId, pageable);
//     }

//     // Get public graphs
//     public Page<KnowledgeGraph> getPublicGraphs(Pageable pageable) {
//         return graphRepository.findByIsPublicTrue(pageable);
//     }

//     // Search graphs
//     public Page<KnowledgeGraph> searchGraphs(Pageable pageable) {
//         return graphRepository.findAll(pageable);
//     }

//     // Get graph by id
//     public Optional<KnowledgeGraph> getGraphById(Long id) {
//         return graphRepository.findById(id);
//     }

//     // Create graph
//     public KnowledgeGraph createGraph(KnowledgeGraph graph) {

//         if (graph.getOwner() != null
//                 && graphRepository.existsByOwner_IdAndTitleIgnoreCase(
//                         graph.getOwner().getId(),
//                         graph.getTitle())) {

//             throw new IllegalStateException("Graph title already exists.");
//         }

//         if (graph.getCreatedAt() == null) {
//             graph.setCreatedAt(LocalDateTime.now());
//         }

//         if (graph.getComplexityScore() == null) {
//             graph.setComplexityScore(0.0);
//         }

//         return graphRepository.save(graph);
//     }

//     // Update graph
//     public KnowledgeGraph updateGraph(Long id, GraphDto dto) {

//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new ResourceNotFoundException(id));

//         if (!graph.getTitle().equalsIgnoreCase(dto.getTitle())
//                 && graphRepository.existsByOwner_IdAndTitleIgnoreCase(
//                         graph.getOwner().getId(),
//                         dto.getTitle())) {

//             throw new IllegalStateException("Graph title already exists.");
//         }

//         graph.setTitle(dto.getTitle());
//         graph.setDescription(dto.getDescription());
//         graph.setDomain(dto.getDomain());
//         graph.setIsPublic(dto.isPublic());
//         graph.setUpdateAt(LocalDateTime.now());

//         return graphRepository.save(graph);
//     }

//     // Delete graph
//     public String deleteGraph(Long id) {

//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new ResourceNotFoundException(id));

//         graphRepository.delete(graph);

//         return "KnowledgeGraph deleted successfully.";
//     }

//     // Get complexity score
//     public Double calculateComplexity(Long id) {

//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new ResourceNotFoundException(id));

//         return graph.getComplexityScore();
//     }
// }