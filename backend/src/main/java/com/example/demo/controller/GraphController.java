package com.example.demo.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.ActivityLog;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.repository.ActivityLogRepository;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.service.GraphOrchestratorService;

@RestController
@RequestMapping("/api/graphs")
@CrossOrigin(origins = "*")
public class GraphController {

    private final KnowledgeGraphRepository knowledgeGraphRepository;
    private final ActivityLogRepository activityLogRepository;
    private final GraphOrchestratorService graphOrchestratorService;

    public GraphController(KnowledgeGraphRepository knowledgeGraphRepository,
                           ActivityLogRepository activityLogRepository,
                           GraphOrchestratorService graphOrchestratorService) {

        this.knowledgeGraphRepository = knowledgeGraphRepository;
        this.activityLogRepository = activityLogRepository;
        this.graphOrchestratorService = graphOrchestratorService;
    }

    // ======================================================
    // Search Graphs
    // GET : /api/graphs/search?query=java
    // ======================================================
    @GetMapping("/search")
    public ResponseEntity<List<KnowledgeGraph>> searchGraphs(
            @RequestParam String query) {

        List<KnowledgeGraph> graphs =
                knowledgeGraphRepository
                        .findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
                                query,
                                query);

        return ResponseEntity.ok(graphs);
    }

    // ======================================================
    // Public Graphs
    // GET : /api/graphs/public?page=0&size=10
    // ======================================================
    @GetMapping("/public")
    public ResponseEntity<Page<KnowledgeGraph>> publicGraphs(

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(

                knowledgeGraphRepository.findAllPublicGraphs(

                        PageRequest.of(page, size)));
    }

    // ======================================================
    // My Graphs
    // GET : /api/graphs/my?ownerId=1
    // ======================================================
    @GetMapping("/my")
    public ResponseEntity<Page<KnowledgeGraph>> myGraphs(

            @RequestParam Long ownerId,

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(

                knowledgeGraphRepository.findAllByOwnerId(

                        ownerId,

                        PageRequest.of(page, size)));
    }

    // ======================================================
    // Get Graph By ID
    // GET : /api/graphs/{id}
    // ======================================================
    @GetMapping("/{id}")
    public ResponseEntity<KnowledgeGraph> getGraph(

            @PathVariable Long id) {

        KnowledgeGraph graph =
                knowledgeGraphRepository.findById(id)

                        .orElseThrow(() ->
                                new RuntimeException("Graph Not Found"));

        return ResponseEntity.ok(graph);
    }

    // ======================================================
    // Create Graph
    // POST : /api/graphs
    // ======================================================
    @PostMapping
    public ResponseEntity<KnowledgeGraph> createGraph(

            @RequestBody KnowledgeGraph graph) {

        KnowledgeGraph savedGraph =
                graphOrchestratorService.createGraph(graph);

        ActivityLog log = new ActivityLog();

        log.setType("CREATE");
        log.setTargetTitle(savedGraph.getTitle());
        log.setOwnerId(savedGraph.getOwner().getId());

        activityLogRepository.save(log);

        return ResponseEntity.ok(savedGraph);
    }
        // ======================================================
    // Update Graph
    // PUT : /api/graphs/{id}
    // ======================================================
    @PutMapping("/{id}")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @RequestBody KnowledgeGraph updatedGraph) {

        KnowledgeGraph existingGraph = knowledgeGraphRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Graph Not Found"));

        existingGraph.setTitle(updatedGraph.getTitle());
        existingGraph.setDescription(updatedGraph.getDescription());
        existingGraph.setIsPublic(updatedGraph.getIsPublic());

        KnowledgeGraph savedGraph = knowledgeGraphRepository.save(existingGraph);

        ActivityLog log = new ActivityLog();
        log.setType("UPDATE");
        log.setTargetTitle(savedGraph.getTitle());
        log.setOwnerId(savedGraph.getOwner().getId());

        activityLogRepository.save(log);

        return ResponseEntity.ok(savedGraph);
    }

    // ======================================================
    // Delete Graph
    // DELETE : /api/graphs/{id}
    // ======================================================
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {

        KnowledgeGraph graph = knowledgeGraphRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Graph Not Found"));

        ActivityLog log = new ActivityLog();
        log.setType("DELETE");
        log.setTargetTitle(graph.getTitle());
        log.setOwnerId(graph.getOwner().getId());

        activityLogRepository.save(log);

        knowledgeGraphRepository.delete(graph);

        return ResponseEntity.ok("KnowledgeGraph deleted successfully.");
    }

    // ======================================================
    // Calculate Graph Complexity
    // POST : /api/graphs/{id}/calculate-complexity
    // ======================================================
    @PostMapping("/{id}/calculate-complexity")
    public ResponseEntity<KnowledgeGraph> calculateComplexity(
            @PathVariable Long id) {

        KnowledgeGraph graph =
                graphOrchestratorService.calculateComplexity(id);

        return ResponseEntity.ok(graph);
    }

    // ======================================================
    // User Activity Logs
    // GET : /api/graphs/activity?ownerId=1
    // ======================================================
    @GetMapping("/activity")
    public ResponseEntity<List<ActivityLog>> getUserActivities(
            @RequestParam Long ownerId) {

        List<ActivityLog> logs =
                activityLogRepository.findAllByOwnerIdOrderByTimestampDesc(ownerId);

        return ResponseEntity.ok(logs);
    }

    // ======================================================
    // Platform Activity Logs
    // GET : /api/graphs/activity/all
    // ======================================================
    @GetMapping("/activity/all")
    public ResponseEntity<List<ActivityLog>> getAllActivities() {

        List<ActivityLog> logs = activityLogRepository.findAll();

        return ResponseEntity.ok(logs);
    }

}