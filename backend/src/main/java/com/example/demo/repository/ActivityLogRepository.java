package com.example.demo.repository;

import org.springframework.boot.autoconfigure.data.web.SpringDataWebProperties.Pageable;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.ActivityLog;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog,Long> {
    Page<ActivityLog>findByUserId(Long userId,Pageable)
    
}
