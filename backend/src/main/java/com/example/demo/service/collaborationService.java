package com.example.demo.service;

import com.example.demo.entity.CollaborationInvite;
import com.example.demo.entity.CollaborationInvite.InviteStatus;
import com.example.demo.repository.CollaborationInviteRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CollaborationService {
    @Autowired
    private CollaborationInviteRepository collaborationInviteRepository;

    // public CollaborationService(CollaborationInviteRepository collaborationInviteRepository) {
    //     this.collaborationInviteRepository = collaborationInviteRepository;
    // } //best practice

    @Transactional
    public void respondToInvite(Long inviteId, InviteStatus status) {
        CollaborationInvite invite = collaborationInviteRepository.findById(inviteId)
                .orElseThrow(() -> new RuntimeException("Invite not found"));

        invite.setStatus(status);
        collaborationInviteRepository.save(invite);
    }
}
