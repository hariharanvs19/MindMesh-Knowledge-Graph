package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.CollaborationInvite.InviteStatus;
import com.example.demo.service.CollaborationService;

@RestController
@RequestMapping("/api/collab")
@CrossOrigin(origins = "*")
public class CollaborationController {

    private final CollaborationService collaborationService;

    public CollaborationController(CollaborationService collaborationService) {
        this.collaborationService = collaborationService;
    }

    // ======================================================
    // GET : /api/collab/respond
    // Respond to a collaboration invite
    // Example:
    // /api/collab/respond?inviteId=1&status=ACCEPTED
    // ======================================================
    @GetMapping("/respond")
    public ResponseEntity<String> respondToInvite(
            @RequestParam Long inviteId,
            @RequestParam InviteStatus status) {

        collaborationService.respondToInvite(inviteId, status);

        return ResponseEntity.ok("Invitation response updated successfully.");
    }

}