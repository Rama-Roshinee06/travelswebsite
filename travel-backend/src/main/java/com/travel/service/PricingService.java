package com.travel.service;

import com.travel.repository.BehaviorLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PricingService {

    private final BehaviorLogRepository behaviorLogRepository;

    /**
     * Calculates the price for an itinerary based on demand.
     * Surge logic: base_price * (1 + (recent_searches / 100))
     */
    public double calculateDynamicPrice(String destination, double basePrice) {
        long searchCount = behaviorLogRepository.count(); // Simplified: counting all logs for now
        // In a real scenario, you'd filter logs for the specific destination in the
        // last 24 hours.

        double surgeFactor = 1.0;
        if (searchCount > 50) {
            surgeFactor = 1.2; // 20% surge
        } else if (searchCount > 100) {
            surgeFactor = 1.5; // 50% surge
        }

        return basePrice * surgeFactor;
    }
}
