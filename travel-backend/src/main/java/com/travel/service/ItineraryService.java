package com.travel.service;

import com.travel.dto.ResponseDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.time.Duration;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ItineraryService {

    private final WebClient.Builder webClientBuilder;

    @Value("${ai.service.url:http://localhost:5000}")
    private String aiServiceUrl;

    public Mono<Map> generateItinerary(Map<String, Object> request) {
        return webClientBuilder.build()
                .post()
                .uri(aiServiceUrl + "/api/v1/itinerary/generate")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(Map.class)
                .timeout(Duration.ofSeconds(10)); // Proper timeout handling as per constraints
    }
}
