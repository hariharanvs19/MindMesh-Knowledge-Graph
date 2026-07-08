package com.example.demo.controller;


import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;


import com.example.demo.dto.GraphDto;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.ActivityLogService;
import com.example.demo.service.GraphOrchestratorService;
import com.example.demo.service.GraphService;



@RestController
@RequestMapping("/api/graphs")
@CrossOrigin(origins = "*")
public class GraphController {


    private final GraphService graphService;

    private final GraphOrchestratorService orchestratorService;

    private final ActivityLogService activityLogService;



    public GraphController(
            GraphService graphService,
            GraphOrchestratorService orchestratorService,
            ActivityLogService activityLogService) {

        this.graphService = graphService;
        this.orchestratorService = orchestratorService;
        this.activityLogService = activityLogService;
    }



    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<KnowledgeGraph> createGraph(
            @Valid @RequestBody KnowledgeGraph graph) {


        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(graphService.createGraph(graph));

    }



    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> getAllGraphs(
            Pageable pageable) {


        return ResponseEntity.ok(
                graphService.getAllGraphs(pageable));
    }



    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<KnowledgeGraph> getGraphById(
            @PathVariable Long id) {


        return ResponseEntity.ok(
                graphService.getGraphById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(id)));

    }




    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<KnowledgeGraph> updateGraph(
            @PathVariable Long id,
            @Valid @RequestBody GraphDto dto) {


        return ResponseEntity.ok(
                graphService.updateGraph(id,dto));

    }




    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteGraph(
            @PathVariable Long id) {


        return ResponseEntity.ok(
                graphService.deleteGraph(id));

    }




    @GetMapping("/my")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> getMyGraphs(
            @RequestParam Long ownerId,
            Pageable pageable) {


        return ResponseEntity.ok(
                graphService.getMyGraphs(ownerId,pageable));

    }



    @GetMapping("/public")
    @PreAuthorize("permitAll()")
    public ResponseEntity<Page<KnowledgeGraph>> getPublicGraphs(
            Pageable pageable) {


        return ResponseEntity.ok(
                graphService.getPublicGraphs(pageable));

    }




    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Page<KnowledgeGraph>> searchGraphs(
            Pageable pageable) {


        return ResponseEntity.ok(
                graphService.searchGraphs(pageable));

    }



    @PostMapping("/{id}/calculate-complexity")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<Double> calculateComplexity(
            @PathVariable Long id) {


        return ResponseEntity.ok(
                orchestratorService.calculateComplexity(id));

    }



    @GetMapping("/activity")
    @PreAuthorize("hasAnyRole('ADMIN','DOMAIN')")
    public ResponseEntity<?> getMyActivity() {

        return ResponseEntity.ok(
                activityLogService.getCurrentUserActivities());

    }



    @GetMapping("/activity/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllActivities() {

        return ResponseEntity.ok(
                activityLogService.getAllActivities());

    }

}