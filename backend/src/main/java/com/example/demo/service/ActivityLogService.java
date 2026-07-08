package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entity.ActivityLog;
import com.example.demo.repository.ActivityLogRepository;

@Service
public class ActivityLogService {

    private final ActivityLogRepository activityLogRepository;

    public ActivityLogService(ActivityLogRepository activityLogRepository) {
        this.activityLogRepository = activityLogRepository;
    }

    /**
     * Returns all activity logs.
     */
    public List<ActivityLog> getAllActivities() {
        return activityLogRepository.findAll();
    }

    /**
     * Returns current user's activity logs.
     * (For now returns all logs until authentication is implemented.)
     */
    public List<ActivityLog> getCurrentUserActivities() {

        // Later you can replace this with:
        // return activityLogRepository.findByOwnerId(currentUserId);

        return activityLogRepository.findAll();
    }
}