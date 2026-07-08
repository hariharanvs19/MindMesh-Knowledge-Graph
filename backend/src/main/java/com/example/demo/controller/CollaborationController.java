package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
    public ResponseEntity<CollaborationInvite> sendInvite(
            @RequestBody CollaborationInvite invite) {

        CollaborationInvite savedInvite =
                collaborationService.sendInvite(invite);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedInvite);
    }

    /**
     * Respond to Invitation
     */
    @PostMapping("/respond")
    public ResponseEntity<CollaborationInvite> respondInvitation(
            @RequestParam Long inviteId,
            @RequestParam String status) {

        CollaborationInvite invite =
                collaborationService.respondToInvite(inviteId, status);

        return ResponseEntity.ok(invite);
    }

    /**
     * Get Invitations Received
     */
    @GetMapping("/received/{receiverId}")
    public ResponseEntity<List<CollaborationInvite>> getReceivedInvites(
            @PathVariable Long receiverId) {

        return ResponseEntity.ok(
                collaborationService.getReceivedInvites(receiverId));
    }

    /**
     * Get Invitations Sent
     */
    @GetMapping("/sent/{senderId}")
    public ResponseEntity<List<CollaborationInvite>> getSentInvites(
            @PathVariable Long senderId) {

        return ResponseEntity.ok(
                collaborationService.getSentInvites(senderId));
    }

    /**
     * Get Invitations for Graph
     */
    @GetMapping("/graph/{graphId}")
    public ResponseEntity<List<CollaborationInvite>> getGraphInvites(
            @PathVariable Long graphId) {

        return ResponseEntity.ok(
                collaborationService.getGraphInvites(graphId));
    }

    /**
     * Get Invitation By Id
     */
    @GetMapping("/{inviteId}")
    public ResponseEntity<CollaborationInvite> getInviteById(
            @PathVariable Long inviteId) {

        return ResponseEntity.ok(
                collaborationService.getInviteById(inviteId));
    }

    /**
     * Get Invitations By Status
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<CollaborationInvite>> getInvitesByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                collaborationService.getInvitesByStatus(status));
    }

    /**
     * Delete Invitation
     */
    @DeleteMapping("/{inviteId}")
    public ResponseEntity<String> deleteInvite(
            @PathVariable Long inviteId) {

        collaborationService.deleteInvite(inviteId);

        return ResponseEntity.ok("Collaboration invite deleted successfully");
    }
}