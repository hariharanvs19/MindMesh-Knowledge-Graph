package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.CollaborationInvite;

@Repository
public interface CollaborationInviteRepository extends JpaRepository<CollaborationInvite, Long> {

    // Find all invitations received by a user
    List<CollaborationInvite> findByReceiver_Id(Long receiverId);

    // Find all invitations sent by a user
    List<CollaborationInvite> findBySender_Id(Long senderId);

    // Find all invitations for a graph
    List<CollaborationInvite> findByGraph_Id(Long graphId);

    // Find invitations by status (PENDING, ACCEPTED, REJECTED)
    List<CollaborationInvite> findByStatus(String status);

    // Check whether an invitation already exists
    boolean existsByGraph_IdAndSender_IdAndReceiver_Id(
            Long graphId,
            Long senderId,
            Long receiverId);

}