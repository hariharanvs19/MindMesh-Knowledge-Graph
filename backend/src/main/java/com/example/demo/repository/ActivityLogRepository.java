package com.example.demo.repository;


import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.ActivityLog;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog,Long> {
    Page<ActivityLog>findByUserId(Long userId,Pageable pageable);
    Page<ActivityLog>findAll(Pageable pageable);
    List<ActivityLog>findGraphId(Long graphId);
    
}
