package com.travel.dto;

import java.util.List;

public record RecommendationRequest(
        Integer userAge,
        String currentSeason,
        List<String> interests) {
}
