package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.CollaborationInvite;
import com.example.demo.service.CollaborationService;

@RestController
@RequestMapping("/api/collab")
public class CollaborationController {

    private final CollaborationService collaborationService;

    public CollaborationController(CollaborationService collaborationService) {
        this.collaborationService = collaborationService;
    }

    /**
     * Send Collaboration Invite
     */
    @PostMapping("/invite")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<CollaborationInvite> sendInvite(
            @RequestBody CollaborationInvite invite) {

        CollaborationInvite savedInvite = collaborationService.sendInvite(invite);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedInvite);
    }

    /**
     * Respond to Collaboration Invite
     */
    @PostMapping("/respond")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<CollaborationInvite> respondToInvite(
            @RequestParam Long inviteId,
            @RequestParam String status) {

        CollaborationInvite invite =
                collaborationService.respondToInvite(inviteId, status);

        return ResponseEntity.ok(invite);
    }

    /**
     * Get Invite by ID
     */
    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<CollaborationInvite> getInviteById(
            @PathVariable Long id) {

        CollaborationInvite invite =
                collaborationService.getInviteById(id);

        return ResponseEntity.ok(invite);
    }

    /**
     * Get Received Invites
     */
    @GetMapping("/received/{receiverId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<CollaborationInvite>> getReceivedInvites(
            @PathVariable Long receiverId) {

        return ResponseEntity.ok(
                collaborationService.getReceivedInvites(receiverId));
    }

    /**
     * Get Sent Invites
     */
    @GetMapping("/sent/{senderId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<CollaborationInvite>> getSentInvites(
            @PathVariable Long senderId) {

        return ResponseEntity.ok(
                collaborationService.getSentInvites(senderId));
    }

    /**
     * Get Graph Invites
     */
    @GetMapping("/graph/{graphId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<CollaborationInvite>> getGraphInvites(
            @PathVariable Long graphId) {

        return ResponseEntity.ok(
                collaborationService.getGraphInvites(graphId));
    }

    /**
     * Get Invites by Status
     */
    @GetMapping("/status/{status}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<CollaborationInvite>> getInvitesByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                collaborationService.getInvitesByStatus(status));
    }

    /**
     * Delete Invite
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteInvite(
            @PathVariable Long id) {

        collaborationService.deleteInvite(id);

        return ResponseEntity.ok("Collaboration invite deleted successfully");
    }
}