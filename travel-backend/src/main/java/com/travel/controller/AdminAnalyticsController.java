package com.travel.controller;

import com.travel.dto.ResponseDTO;
import com.travel.repository.BehaviorLogRepository;
import com.travel.repository.TransactionRepository;
import com.travel.model.Transaction;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/analytics")
@RequiredArgsConstructor
public class AdminAnalyticsController {

    private final TransactionRepository transactionRepository;
    private final BehaviorLogRepository behaviorLogRepository;

    @GetMapping("/summary")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ResponseDTO<Map<String, Object>>> getSummary() {
        Map<String, Object> stats = new HashMap<>();

        long totalUsers = behaviorLogRepository.count(); // Approximate use count
        long totalTransactions = transactionRepository.count();
        double totalRevenue = transactionRepository.findAll().stream()
                .filter(t -> t.getStatus() == Transaction.PaymentStatus.SUCCESS)
                .mapToDouble(Transaction::getAmount)
                .sum();

        stats.put("totalInteractions", totalUsers);
        stats.put("totalTransactions", totalTransactions);
        stats.put("totalRevenue", totalRevenue);
        stats.put("currency", "INR");

        return ResponseEntity.ok(new ResponseDTO<>("Analytics summary retrieved", stats));
    }
}
