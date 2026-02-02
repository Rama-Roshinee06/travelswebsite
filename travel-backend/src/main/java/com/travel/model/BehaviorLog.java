package com.travel.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "behavior_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BehaviorLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String actionType; // e.g., CLICK, SEARCH, VIEW

    @Column(columnDefinition = "TEXT")
    private String actionData; // JSON or string details about the interaction

    private LocalDateTime timestamp;

    @PrePersist
    protected void onAction() {
        timestamp = LocalDateTime.now();
    }
}
