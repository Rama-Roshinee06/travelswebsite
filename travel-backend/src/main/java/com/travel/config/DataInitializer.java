package com.travel.config;

import com.travel.model.Destination;
import com.travel.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final DestinationRepository destinationRepository;

    @Override
    public void run(String... args) throws Exception {
        if (destinationRepository.count() == 0) {
            destinationRepository.saveAll(List.of(
                    Destination.builder()
                            .name("Goa")
                            .country("India")
                            .categories(List.of("Beach", "Party", "Relaxation"))
                            .minAge(18)
                            .maxAge(60)
                            .bestSeasons(List.of("Winter", "Summer"))
                            .description("Sun, sand, and sea.")
                            .baseScore(4.5)
                            .build(),
                    Destination.builder()
                            .name("Manali")
                            .country("India")
                            .categories(List.of("Adventure", "Nature", "Mountains"))
                            .minAge(10)
                            .maxAge(55)
                            .bestSeasons(List.of("Winter", "Summer"))
                            .description("Snow-capped peaks and valley views.")
                            .baseScore(4.2)
                            .build(),
                    Destination.builder()
                            .name("Paris")
                            .country("France")
                            .categories(List.of("Culture", "Art", "Food"))
                            .minAge(5)
                            .maxAge(80)
                            .bestSeasons(List.of("Spring", "Summer", "Autumn"))
                            .description("The city of lights and love.")
                            .baseScore(4.8)
                            .build(),
                    Destination.builder()
                            .name("Kyoto")
                            .country("Japan")
                            .categories(List.of("Culture", "History", "Nature"))
                            .minAge(5)
                            .maxAge(85)
                            .bestSeasons(List.of("Spring", "Autumn"))
                            .description("Ancient temples and beautiful gardens.")
                            .baseScore(4.7)
                            .build()));
        }
    }
}
