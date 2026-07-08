package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.CollaborationInvite;
import com.example.demo.service.CollaborationService;

@RestController
@RequestMapping("/api/collab")
public class CollaborationController {

    private final CollaborationService collaborationService;

    public CollaborationController(
            CollaborationService collaborationService) {

        this.collaborationService = collaborationService;
    }

    // Respond to collaboration invitation
    @PostMapping("/respond")
    public ResponseEntity<CollaborationInvite> respondInvitation(
            @RequestParam Long inviteId,
            @RequestParam String status) {

        return ResponseEntity.ok(
                collaborationService.respondInvitation(
                        inviteId,
                        status));
    }
}