package com.travel.repository;

import com.travel.model.BehaviorLog;
import com.travel.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BehaviorLogRepository extends JpaRepository<BehaviorLog, Long> {
    List<BehaviorLog> findByUser(User user);
}
