package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entity.CollaborationInvite;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.CollaborationInviteRepository;

@Service
public class CollaborationService {

    private final CollaborationInviteRepository collaborationRepository;

    public CollaborationService(CollaborationInviteRepository collaborationRepository) {
        this.collaborationRepository = collaborationRepository;
    }

    /**
     * Send a collaboration invite
     */
    public CollaborationInvite sendInvite(CollaborationInvite invite) {

        boolean exists = collaborationRepository
                .existsByGraph_IdAndSender_IdAndReceiver_Id(
                        invite.getGraph().getId(),
                        invite.getSender().getId(),
                        invite.getReceiver().getId());

        if (exists) {
            throw new IllegalStateException("Collaboration invite already exists.");
        }

        invite.setStatus("PENDING");

        return collaborationRepository.save(invite);
    }

    /**
     * Get invitations received by user
     */
    public List<CollaborationInvite> getReceivedInvites(Long receiverId) {

        return collaborationRepository.findByReceiver_Id(receiverId);
    }

    /**
     * Get invitations sent by user
     */
    public List<CollaborationInvite> getSentInvites(Long senderId) {

        return collaborationRepository.findBySender_Id(senderId);
    }

    /**
     * Get all invitations for a graph
     */
    public List<CollaborationInvite> getGraphInvites(Long graphId) {

        return collaborationRepository.findByGraph_Id(graphId);
    }

    /**
     * Respond to invitation
     */
    public CollaborationInvite respondToInvite(Long inviteId, String status) {

        CollaborationInvite invite = collaborationRepository.findById(inviteId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Collaboration invite not found"));

        invite.setStatus(status.toUpperCase());

        return collaborationRepository.save(invite);
    }

    /**
     * Delete invitation
     */
    public void deleteInvite(Long inviteId) {

        CollaborationInvite invite = collaborationRepository.findById(inviteId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Collaboration invite not found"));

        collaborationRepository.delete(invite);
    }

    /**
     * Get invitation by id
     */
    public CollaborationInvite getInviteById(Long inviteId) {

        return collaborationRepository.findById(inviteId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Collaboration invite not found"));
    }

    /**
     * Get invitations by status
     */
    public List<CollaborationInvite> getInvitesByStatus(String status) {

        return collaborationRepository.findByStatus(status.toUpperCase());
    }
}