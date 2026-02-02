package com.travel.service;

import com.travel.model.BehaviorLog;
import com.travel.model.User;
import com.travel.repository.BehaviorLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserBehaviorService {

    private final BehaviorLogRepository behaviorLogRepository;

    public void logAction(String actionType, String actionData) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        
        BehaviorLog log = BehaviorLog.builder()
                .user(user)
                .actionType(actionType)
                .actionData(actionData)
                .build();
        
        behaviorLogRepository.save(log);
    }

    public List<BehaviorLog> getLogsForCurrentUser() {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return behaviorLogRepository.findByUser(user);
    }
}
