package com.example.demo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "edges")
public class Edge {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private Long sourceNodeId;
    @Column(nullable = false)
    private Long targetNodeId;
    @Column(nullable = false)
    private String relationshipType;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "knowledge_graph_id",nullable = fasle)
    private

    
}
