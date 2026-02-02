package com.travel.controller;

import com.travel.dto.ResponseDTO;
import com.travel.model.BehaviorLog;
import com.travel.service.UserBehaviorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/behavior")
@RequiredArgsConstructor
public class UserBehaviorController {

    private final UserBehaviorService userBehaviorService;

    @PostMapping("/track")
    public ResponseEntity<ResponseDTO<String>> trackAction(
            @RequestParam String type,
            @RequestBody String data) {
        userBehaviorService.logAction(type, data);
        return ResponseEntity.ok(new ResponseDTO<>("Action tracked successfully", null));
    }

    @GetMapping("/logs")
    public ResponseEntity<ResponseDTO<List<BehaviorLog>>> getMyLogs() {
        return ResponseEntity
                .ok(new ResponseDTO<>("Logs retrieved successfully", userBehaviorService.getLogsForCurrentUser()));
    }
}
