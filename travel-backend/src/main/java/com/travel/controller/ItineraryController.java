package com.travel.controller;

import com.travel.dto.ResponseDTO;
import com.travel.service.ItineraryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.Map;

@RestController
@RequestMapping("/api/itinerary")
@RequiredArgsConstructor
public class ItineraryController {

    private final ItineraryService itineraryService;
    private final PricingService pricingService;

    @PostMapping("/generate")
    public Mono<ResponseEntity<ResponseDTO<Map>>> generate(@RequestBody Map<String, Object> request) {
        String destination = (String) request.getOrDefault("destination", "Generic");
        double dynamicPrice = pricingService.calculateDynamicPrice(destination, 999.0); // Base price 999 INR

        return itineraryService.generateItinerary(request)
                .map(data -> {
                    data.put("price", dynamicPrice);
                    data.put("currency", "INR");
                    return ResponseEntity
                            .ok(new ResponseDTO<>("Itinerary generated successfully with surge pricing", data));
                });
    }
}
