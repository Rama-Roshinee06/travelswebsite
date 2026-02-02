package com.travel.service;

import com.travel.dto.RecommendationRequest;
import com.travel.model.Destination;
import com.travel.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final DestinationRepository destinationRepository;

    /**
     * Recommends destinations based on Age, Season, and Interests.
     * Results are cached in Redis to improve performance.
     */
    @Cacheable(value = "recommendations", key = "#request.hashCode()")
    public List<Destination> getRecommendations(RecommendationRequest request) {
        List<Destination> allDestinations = destinationRepository.findAll();

        return allDestinations.stream()
                .map(destination -> {
                    double score = calculateScore(destination, request);
                    return new DestinationScore(destination, score);
                })
                .filter(ds -> ds.score() > 0)
                .sorted(Comparator.comparingDouble(DestinationScore::score).reversed())
                .map(DestinationScore::destination)
                .limit(5)
                .collect(Collectors.toList());
    }

    private double calculateScore(Destination destination, RecommendationRequest request) {
        double score = destination.getBaseScore() != null ? destination.getBaseScore() : 1.0;

        // 1. Age Consistency check
        if (request.userAge() != null) {
            if (request.userAge() < destination.getMinAge() || request.userAge() > destination.getMaxAge()) {
                return 0; // Incompatible age range
            }
        }

        // 2. Season Matching (+2 points)
        if (request.currentSeason() != null && destination.getBestSeasons().contains(request.currentSeason())) {
            score += 2.0;
        }

        // 3. Interest Matching (+1.5 points per matching category)
        if (request.interests() != null && !request.interests().isEmpty()) {
            long matchingInterests = destination.getCategories().stream()
                    .filter(cat -> request.interests().contains(cat))
                    .count();
            score += (matchingInterests * 1.5);
        }

        return score;
    }

    private record DestinationScore(Destination destination, double score) {
    }
}
