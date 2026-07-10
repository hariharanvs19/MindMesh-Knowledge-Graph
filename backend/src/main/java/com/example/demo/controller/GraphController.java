package com.example.demo.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.example.demo.entity.ActivityLog;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.exception.ResourceNotFoundException;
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


    public GraphController(
            KnowledgeGraphRepository knowledgeGraphRepository,
            ActivityLogRepository activityLogRepository,
            GraphOrchestratorService graphOrchestratorService) {

        this.knowledgeGraphRepository = knowledgeGraphRepository;
        this.activityLogRepository = activityLogRepository;
        this.graphOrchestratorService = graphOrchestratorService;
    }


    // ======================================================
    // Get All Graphs
    // GET : /api/graphs
    // ======================================================
    @GetMapping
    public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {

        List<KnowledgeGraph> graphs =
                knowledgeGraphRepository.findAll();

        return ResponseEntity.ok(graphs);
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
    // GET : /api/graphs/public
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
    // GET : /api/graphs/my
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
                        new ResourceNotFoundException(
                                "Graph not found with id : " + id));


        return ResponseEntity.ok(graph);
    }



    // ======================================================
    // Create Graph
    // POST : /api/graphs
    // ======================================================
    @PostMapping
    public ResponseEntity<KnowledgeGraph> createGraph(

            @Valid @RequestBody KnowledgeGraph graph) {


        KnowledgeGraph savedGraph =
                graphOrchestratorService.createGraph(graph);



        ActivityLog log = new ActivityLog();

        log.setType("CREATE");
        log.setTargetTitle(savedGraph.getTitle());
        log.setOwnerId(savedGraph.getOwner().getId());


        activityLogRepository.save(log);



        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedGraph);
    }




    // ======================================================
    // Update Graph
    // PUT : /api/graphs/{id}
    // ======================================================
    @PutMapping("/{id}")
    public ResponseEntity<KnowledgeGraph> updateGraph(

            @PathVariable Long id,

            @Valid @RequestBody KnowledgeGraph updatedGraph) {


        KnowledgeGraph existingGraph =
                knowledgeGraphRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Graph not found with id : " + id));



        existingGraph.setTitle(updatedGraph.getTitle());

        existingGraph.setDescription(
                updatedGraph.getDescription());

        existingGraph.setIsPublic(
                updatedGraph.getIsPublic());



        KnowledgeGraph savedGraph =
                knowledgeGraphRepository.save(existingGraph);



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


        KnowledgeGraph graph =
                knowledgeGraphRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Graph not found with id : " + id));



        ActivityLog log = new ActivityLog();

        log.setType("DELETE");
        log.setTargetTitle(graph.getTitle());
        log.setOwnerId(graph.getOwner().getId());


        activityLogRepository.save(log);



        knowledgeGraphRepository.delete(graph);



        return ResponseEntity.ok(
                "KnowledgeGraph deleted successfully.");
    }





    // ======================================================
    // Calculate Complexity
    // POST :
    // /api/graphs/{id}/calculate-complexity
    // ======================================================
    @PostMapping("/{id}/calculate-complexity")
    public ResponseEntity<KnowledgeGraph> calculateComplexity(

            @PathVariable Long id) {


        KnowledgeGraph graph =
                graphOrchestratorService.calculateComplexity(id);


        return ResponseEntity.ok(graph);
    }





    // ======================================================
    // User Activity
    // GET : /api/graphs/activity
    // ======================================================
    @GetMapping("/activity")
    public ResponseEntity<List<ActivityLog>> getUserActivities(

            @RequestParam Long ownerId) {


        List<ActivityLog> logs =
                activityLogRepository
                .findAllByOwnerIdOrderByTimestampDesc(ownerId);


        return ResponseEntity.ok(logs);
    }





    // ======================================================
    // All Activity Logs
    // GET : /api/graphs/activity/all
    // ======================================================
    @GetMapping("/activity/all")
    public ResponseEntity<List<ActivityLog>> getAllActivities() {


        return ResponseEntity.ok(
                activityLogRepository.findAll());
    }

}