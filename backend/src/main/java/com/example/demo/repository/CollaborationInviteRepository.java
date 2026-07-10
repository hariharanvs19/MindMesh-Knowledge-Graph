package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.CollaborationInvite;

@Repository
public interface CollaborationInviteRepository extends JpaRepository<CollaborationInvite, Long> {

    List<CollaborationInvite> findByReceiverIdAndStatus(
            Long receiverId,
            CollaborationInvite.InviteStatus status);

}