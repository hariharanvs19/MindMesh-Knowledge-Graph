// package com.example.demo.entity;

// import java.time.LocalDateTime;
// import java.util.List;

// import ch.qos.logback.core.pattern.parser.Node;
// import jakarta.persistence.CascadeType;
// import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
// import jakarta.persistence.FetchType;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import jakarta.persistence.JoinColumn;
// import jakarta.persistence.ManyToOne;
// import jakarta.persistence.OneToMany;
// import jakarta.persistence.Table;

// @Entity
// @Table(name = "knowledgeGraphs")

// public class KnowledgeGraph {
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     @Column(nullable = false,length = 200)
//     private String title;
//     @Column(length = 2000)
//     private String description;
//     @Column(length = 100)
//     private String domain;
//     @Column(nullable = false,columnDefinition = "DOUBLE DEFAULT 0.0")
//     private Double complexityScore = 0.0;
//     @Column(nullable = false,columnDefinition = "BOOLEAN DEFAULT FALSE")
//     private Boolean isPublic=false;
//     @Column(nullable = false)
//     private LocalDateTime createdAt;
//     private LocalDateTime updateAt;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "owner_id",nullable = false)
//     private SystemAccount owner;
//     @OneToMany(mappedBy = "knowledgeGraph",cascade = CascadeType.ALL,orphanRemoval = true)
//     private List<Node> nodes;
//     @OneToMany(mappedBy = "knowledgeGraph",cascade = CascadeType.ALL,orphanRemoval = true)
//     private List<Edge> edges;

    
    



// }
