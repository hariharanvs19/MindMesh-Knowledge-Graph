package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "collaboration_invites")
public class CollaborationInvite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Graph
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "graph_id", nullable = false)
    private KnowledgeGraph graph;

    // Sender
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id", nullable = false)
    private SystemAccount sender;

    // Receiver
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "receiver_id", nullable = false)
    private SystemAccount receiver;

    // READ / WRITE
    @Column(nullable = false, length = 20)
    private String accessLevel;

    // PENDING / ACCEPTED / REJECTED
    @Column(nullable = false, length = 20)
    private String status;

    // Default Constructor
    public CollaborationInvite() {
    }

    // Parameterized Constructor
    public CollaborationInvite(Long id, KnowledgeGraph graph, SystemAccount sender,
                               SystemAccount receiver, String accessLevel, String status) {
        this.id = id;
        this.graph = graph;
        this.sender = sender;
        this.receiver = receiver;
        this.accessLevel = accessLevel;
        this.status = status;
    }

    // Getters & Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public KnowledgeGraph getGraph() {
        return graph;
    }

    public void setGraph(KnowledgeGraph graph) {
        this.graph = graph;
    }

    public SystemAccount getSender() {
        return sender;
    }

    public void setSender(SystemAccount sender) {
        this.sender = sender;
    }

    public SystemAccount getReceiver() {
        return receiver;
    }

    public void setReceiver(SystemAccount receiver) {
        this.receiver = receiver;
    }

    public String getAccessLevel() {
        return accessLevel;
    }

    public void setAccessLevel(String accessLevel) {
        this.accessLevel = accessLevel;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}