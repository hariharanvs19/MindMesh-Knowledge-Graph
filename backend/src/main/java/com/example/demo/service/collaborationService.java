package com.example.demo.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.entity.CollaborationInvite;
import com.example.demo.entity.CollaborationInvite.InviteStatus;
import com.example.demo.repository.CollaborationInviteRepository;

@Service
public class CollaborationService {

    private final CollaborationInviteRepository collaborationInviteRepository;

    public CollaborationService(CollaborationInviteRepository collaborationInviteRepository) {
        this.collaborationInviteRepository = collaborationInviteRepository;
    }

    @Transactional
    public void respondToInvite(Long inviteId, InviteStatus status) {

        CollaborationInvite invite = collaborationInviteRepository
                .findById(inviteId)
                .orElseThrow(() -> new RuntimeException("Invite not found"));

        invite.setStatus(status);

        collaborationInviteRepository.save(invite);
    }

}