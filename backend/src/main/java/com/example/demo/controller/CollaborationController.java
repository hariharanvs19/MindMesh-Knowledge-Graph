package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/collab")
public class CollaborationController {

    public CollaborationController() {
    }

    @PostMapping("/respond")
    public ResponseEntity<String> respondToInvitation(
            @RequestParam Long collaborationId,
            @RequestParam String response) {

        return ResponseEntity.ok("Collaboration response recorded successfully");
    }
}