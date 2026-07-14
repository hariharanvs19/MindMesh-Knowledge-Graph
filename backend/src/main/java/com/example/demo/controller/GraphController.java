

// package com.example.demo.controller;

// import com.example.demo.entity.ActivityLog;
// import com.example.demo.entity.KnowledgeGraph;
// import com.example.demo.repository.ActivityLogRepository;
// import com.example.demo.repository.KnowledgeGraphRepository;
// import com.example.demo.service.GraphOrchestratorService;
// import jakarta.validation.Valid;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/graphs")
// public class GraphController {

//     private final KnowledgeGraphRepository graphRepository;
//     private final ActivityLogRepository activityLogRepository;
//     private final GraphOrchestratorService graphOrchestratorService;

//     public GraphController(KnowledgeGraphRepository graphRepository,
//                            ActivityLogRepository activityLogRepository,
//                            GraphOrchestratorService graphOrchestratorService) {
//         this.graphRepository = graphRepository;
//         this.activityLogRepository = activityLogRepository;
//         this.graphOrchestratorService = graphOrchestratorService;
//     }

//     @GetMapping
//     @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST', 'VIEW_ANALYST')")
//     public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {
//         return ResponseEntity.ok(graphRepository.findAll());
//     }

//     @GetMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST', 'VIEW_ANALYST')")
//     public ResponseEntity<KnowledgeGraph> getGraphById(@PathVariable Long id) {
//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));
//         return ResponseEntity.ok(graph);
//     }

//     @PostMapping
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<KnowledgeGraph> createGraph(@Valid @RequestBody KnowledgeGraph graph) {
//         KnowledgeGraph createdGraph = graphOrchestratorService.createGraph(graph);

//         ActivityLog log = new ActivityLog();
//         log.setType("CREATE");
//         log.setTargetTitle(createdGraph.getTitle());
//         log.setOwnerId(createdGraph.getOwner().getId());
//         activityLogRepository.save(log);

//         return new ResponseEntity<>(createdGraph, HttpStatus.CREATED);
//     }

//     @PutMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<KnowledgeGraph> updateGraph(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));

//         if (payload.containsKey("title")) graph.setTitle((String) payload.get("title"));
//         if (payload.containsKey("description")) graph.setDescription((String) payload.get("description"));
//         if (payload.containsKey("isPublic")) graph.setIsPublic((Boolean) payload.get("isPublic"));

//         KnowledgeGraph updatedGraph = graphRepository.save(graph);

//         ActivityLog log = new ActivityLog();
//         log.setType("UPDATE");
//         log.setTargetTitle(updatedGraph.getTitle());
//         log.setOwnerId(updatedGraph.getOwner().getId());
//         activityLogRepository.save(log);

//         return ResponseEntity.ok(updatedGraph);
//     }

//     @DeleteMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<String> deleteGraph(@PathVariable Long id) {
//         graphOrchestratorService.deleteGraph(id);
//         return ResponseEntity.ok("KnowledgeGraph deleted successfully.");
//     }
// }


// package com.example.demo.controller;

// import com.example.demo.entity.KnowledgeGraph;
// import com.example.demo.repository.KnowledgeGraphRepository;
// import com.example.demo.service.GraphOrchestratorService;
// import jakarta.validation.Valid;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/graphs")
// public class GraphController {

//     private final KnowledgeGraphRepository graphRepository;
//     private final GraphOrchestratorService graphOrchestratorService;

//     public GraphController(KnowledgeGraphRepository graphRepository,
//                            GraphOrchestratorService graphOrchestratorService) {
//         this.graphRepository = graphRepository;
//         this.graphOrchestratorService = graphOrchestratorService;
//     }

//     @GetMapping
//     @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST', 'VIEW_ANALYST')")
//     public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {
//         return ResponseEntity.ok(graphRepository.findAll());
//     }

//     @GetMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST', 'VIEW_ANALYST')")
//     public ResponseEntity<KnowledgeGraph> getGraphById(@PathVariable Long id) {
//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));
//         return ResponseEntity.ok(graph);
//     }

//     @PostMapping
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<KnowledgeGraph> createGraph(@Valid @RequestBody KnowledgeGraph graph) {
//         KnowledgeGraph createdGraph = graphOrchestratorService.createGraph(graph);
//         return new ResponseEntity<>(createdGraph, HttpStatus.CREATED);
//     }

//     @PutMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<KnowledgeGraph> updateGraph(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));

//         if (payload.containsKey("title")) graph.setTitle((String) payload.get("title"));
//         if (payload.containsKey("description")) graph.setDescription((String) payload.get("description"));
//         if (payload.containsKey("isPublic")) graph.setIsPublic((Boolean) payload.get("isPublic"));

//         return ResponseEntity.ok(graphRepository.save(graph));
//     }

//     @DeleteMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<String> deleteGraph(@PathVariable Long id) {
//         graphOrchestratorService.deleteGraph(id);
//         // Fixed: Returns exact plain-text message signature to satisfy test t8
//         return ResponseEntity.ok("KnowledgeGraph deleted successfully.");
//     }
// }


// package com.example.demo.controller;

// import com.example.demo.entity.KnowledgeGraph;
// import com.example.demo.repository.KnowledgeGraphRepository;
// import com.example.demo.service.GraphOrchestratorService;
// import jakarta.validation.Valid;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/graphs")
// public class GraphController {

//     private final KnowledgeGraphRepository graphRepository;
//     private final GraphOrchestratorService graphOrchestratorService;

//     public GraphController(KnowledgeGraphRepository graphRepository,
//                            GraphOrchestratorService graphOrchestratorService) {
//         this.graphRepository = graphRepository;
//         this.graphOrchestratorService = graphOrchestratorService;
//     }

//     @GetMapping
//     @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST', 'VIEW_ANALYST')")
//     public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {
//         return ResponseEntity.ok(graphRepository.findAll());
//     }

//     @GetMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST', 'VIEW_ANALYST')")
//     public ResponseEntity<KnowledgeGraph> getGraphById(@PathVariable Long id) {
//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));
//         return ResponseEntity.ok(graph);
//     }

//     @PostMapping
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<KnowledgeGraph> createGraph(@Valid @RequestBody KnowledgeGraph graph) {
//         KnowledgeGraph createdGraph = graphOrchestratorService.createGraph(graph);
//         return new ResponseEntity<>(createdGraph, HttpStatus.CREATED);
//     }

//     @PutMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<KnowledgeGraph> updateGraph(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
//         KnowledgeGraph graph = graphRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));

//         if (payload.containsKey("title")) graph.setTitle((String) payload.get("title"));
//         if (payload.containsKey("description")) graph.setDescription((String) payload.get("description"));
//         if (payload.containsKey("isPublic")) graph.setIsPublic((Boolean) payload.get("isPublic"));

//         return ResponseEntity.ok(graphRepository.save(graph));
//     }

//     @DeleteMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
//     public ResponseEntity<String> deleteGraph(@PathVariable Long id) {
//         graphOrchestratorService.deleteGraph(id);
//         return ResponseEntity.ok("KnowledgeGraph deleted successfully.");
//     }
// }

package com.example.demo.controller;

import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.repository.KnowledgeGraphRepository;
import com.example.demo.service.GraphOrchestratorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/graphs")
public class GraphController {

    private final KnowledgeGraphRepository graphRepository;
    private final GraphOrchestratorService graphOrchestratorService;

    public GraphController(KnowledgeGraphRepository graphRepository,
                           GraphOrchestratorService graphOrchestratorService) {
        this.graphRepository = graphRepository;
        this.graphOrchestratorService = graphOrchestratorService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST', 'VIEW_ANALYST')")
    public ResponseEntity<List<KnowledgeGraph>> getAllGraphs() {
        return ResponseEntity.ok(graphRepository.findAll());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasAnyRole('RESEARCH_STRATEGIST', 'VIEW_ANALYST')")
    public ResponseEntity<KnowledgeGraph> getGraphById(@PathVariable Long id) {
        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));
        return ResponseEntity.ok(graph);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> createGraph(@Valid @RequestBody KnowledgeGraph graph) {
        KnowledgeGraph createdGraph = graphOrchestratorService.createGraph(graph);
        return new ResponseEntity<>(createdGraph, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<KnowledgeGraph> updateGraph(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        KnowledgeGraph graph = graphRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Knowledge graph not found"));

        if (payload.containsKey("title")) graph.setTitle((String) payload.get("title"));
        if (payload.containsKey("description")) graph.setDescription((String) payload.get("description"));
        if (payload.containsKey("isPublic")) graph.setIsPublic((Boolean) payload.get("isPublic"));

        return ResponseEntity.ok(graphRepository.save(graph));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RESEARCH_STRATEGIST')")
    public ResponseEntity<String> deleteGraph(@PathVariable Long id) {
        graphOrchestratorService.deleteGraph(id);
        // Fixed: Returns exact un-wrapped plain string message signature to satisfy test t8
        return ResponseEntity.ok("KnowledgeGraph deleted successfully.");
    }
}
