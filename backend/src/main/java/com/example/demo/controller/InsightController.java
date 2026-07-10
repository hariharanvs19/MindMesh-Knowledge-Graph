package com.example.demo.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.service.InsightService;

@RestController
@RequestMapping("/api/insights")
@CrossOrigin(origins = "*")
public class InsightController {

    private final InsightService insightService;

    public InsightController(InsightService insightService) {
        this.insightService = insightService;
    }

    // ============================================
    // GET : /api/insights/stats
    // Returns Platform Statistics
    // ============================================
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getPlatformStatistics() {

        Map<String, Object> statistics =
                insightService.getPlatformStats();

        return ResponseEntity.ok(statistics);
    }

}