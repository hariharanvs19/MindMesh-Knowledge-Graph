package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
public class ActivityLog {
    @Id
    @GeneratedValue(strategy =GenerationType.IDEN)

    
}
