package com.example.demo.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/insights")
public class InsightController {

    public InsightController() {
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getPlatformStats() {

        Map<String, Object> stats = new HashMap<>();

        stats.put("totalGraphs", 0);
        stats.put("totalUsers", 0);
        stats.put("publicGraphs", 0);
        stats.put("activeCollaborations", 0);

        return ResponseEntity.ok(stats);
    }
}