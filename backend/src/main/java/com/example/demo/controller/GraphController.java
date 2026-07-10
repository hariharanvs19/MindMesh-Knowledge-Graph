package com.example.demo.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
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



    @GetMapping
    @PreAuthorize("hasAnyRole('KNOWLEDGE_ARCHITECT','RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {

        return ResponseEntity.ok(
                knowledgeGraphRepository.findAll()
        );
    }



    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('KNOWLEDGE_ARCHITECT','RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<List<KnowledgeGraph>> searchGraphs(
            @RequestParam String query) {

        return ResponseEntity.ok(
                knowledgeGraphRepository
                .findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
                        query, query)
        );
    }



    @GetMapping("/public")
    @PreAuthorize("hasAnyRole('KNOWLEDGE_ARCHITECT','RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<Page<KnowledgeGraph>> publicGraphs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(
                knowledgeGraphRepository
                .findAllPublicGraphs(PageRequest.of(page, size))
        );
    }



    @GetMapping("/my")
    @PreAuthorize("hasAnyRole('KNOWLEDGE_ARCHITECT','RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<Page<KnowledgeGraph>> myGraphs(
            @RequestParam Long ownerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {


        return ResponseEntity.ok(
                knowledgeGraphRepository
                .findAllByOwnerId(
                        ownerId,
                        PageRequest.of(page, size))
        );
    }




    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('KNOWLEDGE_ARCHITECT','RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<KnowledgeGraph> getGraph(
            @PathVariable Long id) {


        KnowledgeGraph graph =
                knowledgeGraphRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Graph not found with id : " + id));


        return ResponseEntity.ok(graph);
    }





    @PostMapping
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {


        KnowledgeGraph savedGraph =
                graphOrchestratorService.createGraph(graph);



        ActivityLog log = new ActivityLog();

        log.setType("CREATE");
        log.setTargetTitle(savedGraph.getTitle());


        if(savedGraph.getOwner() != null) {
            log.setOwnerId(savedGraph.getOwner().getId());
        } else {
            log.setOwnerId(0L);
        }


        activityLogRepository.save(log);



        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedGraph);
    }





    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> updateGraph(

            @PathVariable Long id,

            @Valid @RequestBody KnowledgeGraph updatedGraph) {



        KnowledgeGraph existingGraph =
                knowledgeGraphRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Graph not found with id : " + id));



        existingGraph.setTitle(
                updatedGraph.getTitle());

        existingGraph.setDescription(
                updatedGraph.getDescription());

        existingGraph.setIsPublic(
                updatedGraph.getIsPublic());



        KnowledgeGraph savedGraph =
                knowledgeGraphRepository.save(existingGraph);



        ActivityLog log = new ActivityLog();

        log.setType("UPDATE");
        log.setTargetTitle(savedGraph.getTitle());


        if(savedGraph.getOwner() != null) {
            log.setOwnerId(savedGraph.getOwner().getId());
        } else {
            log.setOwnerId(0L);
        }


        activityLogRepository.save(log);



        return ResponseEntity.ok(savedGraph);
    }





    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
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


        if(graph.getOwner() != null) {
            log.setOwnerId(graph.getOwner().getId());
        } else {
            log.setOwnerId(0L);
        }


        activityLogRepository.save(log);



        knowledgeGraphRepository.delete(graph);



        return ResponseEntity.ok(
                "KnowledgeGraph deleted successfully.");
    }





    @PostMapping("/{id}/calculate-complexity")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> calculateComplexity(
            @PathVariable Long id) {


        return ResponseEntity.ok(
                graphOrchestratorService.calculateComplexity(id)
        );
    }





    @GetMapping("/activity")
    @PreAuthorize("hasAnyRole('KNOWLEDGE_ARCHITECT','RESEARCH_STRATEGIST','VIEW_ANALYST')")
    public ResponseEntity<List<ActivityLog>> getUserActivities(
            @RequestParam Long ownerId) {


        return ResponseEntity.ok(
                activityLogRepository
                .findAllByOwnerIdOrderByTimestampDesc(ownerId)
        );
    }





    @GetMapping("/activity/all")
    @PreAuthorize("hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<List<ActivityLog>> getAllActivities() {


        return ResponseEntity.ok(
                activityLogRepository.findAll()
        );
    }

}