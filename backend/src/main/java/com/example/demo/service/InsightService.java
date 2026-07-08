package com.example.demo.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class InsightService {

    public InsightService() {
    }

    public Map<String, Object> getPlatformStats() {

        Map<String, Object> stats = new HashMap<>();

        // Dummy values (replace with repository counts later)
        stats.put("totalGraphs", 0);
        stats.put("totalUsers", 0);
        stats.put("publicGraphs", 0);
        stats.put("activeCollaborations", 0);

        return stats;
    }
}