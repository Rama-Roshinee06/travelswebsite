package com.travel.controller;

import com.travel.dto.RecommendationRequest;
import com.travel.dto.ResponseDTO;
import com.travel.model.Destination;
import com.travel.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    @PostMapping
    public ResponseEntity<ResponseDTO<List<Destination>>> getRecommendations(
            @RequestBody RecommendationRequest request) {
        List<Destination> recommendations = recommendationService.getRecommendations(request);
        return ResponseEntity.ok(new ResponseDTO<>("Recommendations retrieved successfully", recommendations));
    }
}
