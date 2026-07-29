package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "collaboration_invites")
public class CollaborationInvite {

    public enum AccessLevel {
        READ,
        WRITE
    }

    public enum InviteStatus {
        PENDING,
        ACCEPTED,
        REJECTED
    }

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

    // Default Constructor
    public CollaborationInvite() {
    }

    // All-Args Constructor
    public CollaborationInvite(Long id, KnowledgeGraph graph, SystemAccount sender, SystemAccount receiver, AccessLevel accessLevel, InviteStatus status) {
        this.id = id;
        this.graph = graph;
        this.sender = sender;
        this.receiver = receiver;
        this.accessLevel = accessLevel;
        this.status = status != null ? status : InviteStatus.PENDING;
    }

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

    public AccessLevel getAccessLevel() {
         return accessLevel;
         }
    public void setAccessLevel(AccessLevel accessLevel) { this.accessLevel = accessLevel; }

    public InviteStatus getStatus() { return status; }
    public void setStatus(InviteStatus status) { this.status = status; }

    @Override
    public String toString() {
        return "CollaborationInvite{" +
                "id=" + id +
                ", accessLevel=" + accessLevel +
                ", status=" + status +
                '}';
    }
}
