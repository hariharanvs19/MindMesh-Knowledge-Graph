package com.example.demo.controller;

import com.example.demo.entity.CollaborationInvite.InviteStatus;
import com.example.demo.service.CollaborationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/collab")
public class CollaborationController {

    private final CollaborationService collaborationService;

    public CollaborationController(CollaborationService collaborationService) {
        this.collaborationService = collaborationService;
    }

    @PostMapping("/respond")
    public ResponseEntity<Map<String, String>> respondToInvite(@RequestBody Map<String, String> payload) {
        Long inviteId = Long.valueOf(payload.get("inviteId"));
        InviteStatus status = InviteStatus.valueOf(payload.get("status"));

        collaborationService.respondToInvite(inviteId, status);

        return ResponseEntity.ok(Map.of("message", "Invite status updated successfully"));
    }
}
