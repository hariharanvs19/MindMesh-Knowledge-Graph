package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "collaboration_invites")
public class CollaborationInvite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "graph_id", nullable = false)
    private KnowledgeGraph graph;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id", nullable = false)
    private SystemAccount sender;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "receiver_id", nullable = false)
    private SystemAccount receiver;

    @Enumerated(EnumType.STRING)
    @Column(name = "access_level", nullable = false)
    private AccessLevel accessLevel;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private InviteStatus status = InviteStatus.PENDING;

    // Enum for Access Level
    public enum AccessLevel {
        READ,
        WRITE
    }

    // Enum for Invite Status
    public enum InviteStatus {
        PENDING,
        ACCEPTED,
        REJECTED
    }

    // Default Constructor
    public CollaborationInvite() {
    }

    // Parameterized Constructor
    public CollaborationInvite(Long id, KnowledgeGraph graph,
                               SystemAccount sender,
                               SystemAccount receiver,
                               AccessLevel accessLevel,
                               InviteStatus status) {
        this.id = id;
        this.graph = graph;
        this.sender = sender;
        this.receiver = receiver;
        this.accessLevel = accessLevel;
        this.status = status;
    }

    // Getter and Setter for id
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    // Getter and Setter for graph
    public KnowledgeGraph getGraph() {
        return graph;
    }

    public void setGraph(KnowledgeGraph graph) {
        this.graph = graph;
    }

    // Getter and Setter for sender
    public SystemAccount getSender() {
        return sender;
    }

    public void setSender(SystemAccount sender) {
        this.sender = sender;
    }

    // Getter and Setter for receiver
    public SystemAccount getReceiver() {
        return receiver;
    }

    public void setReceiver(SystemAccount receiver) {
        this.receiver = receiver;
    }

    // Getter and Setter for accessLevel
    public AccessLevel getAccessLevel() {
        return accessLevel;
    }

    public void setAccessLevel(AccessLevel accessLevel) {
        this.accessLevel = accessLevel;
    }

    // Getter and Setter for status
    public InviteStatus getStatus() {
        return status;
    }

    public void setStatus(InviteStatus status) {
        this.status = status;
    }

    @Override
    public String toString() {
        return "CollaborationInvite{" +
                "id=" + id +
                ", accessLevel=" + accessLevel +
                ", status=" + status +
                '}';
    }
}