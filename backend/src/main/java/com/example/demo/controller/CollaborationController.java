package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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

    // Respond to Collaboration Invite
    @PostMapping("/respond")
    public ResponseEntity<String> respondToInvite(
            @RequestBody RespondInviteRequest request) {

        collaborationService.respondToInvite(
                request.getInviteId(),
                request.getStatus());

        return ResponseEntity.ok("Invitation response updated successfully.");
    }

    // ==========================
    // Request DTO
    // ==========================
    public static class RespondInviteRequest {

        private Long inviteId;
        private InviteStatus status;

        public RespondInviteRequest() {
        }

        public Long getInviteId() {
            return inviteId;
        }

        public void setInviteId(Long inviteId) {
            this.inviteId = inviteId;
        }

        public InviteStatus getStatus() {
            return status;
        }

        public void setStatus(InviteStatus status) {
            this.status = status;
        }
    }
}