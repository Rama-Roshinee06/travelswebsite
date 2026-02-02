package com.travel.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "destinations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Destination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String country;

    @ElementCollection
    private List<String> categories; // e.g., Adventure, Relaxation, Culture

    private Integer minAge;
    private Integer maxAge;

    @ElementCollection
    private List<String> bestSeasons; // e.g., Summer, Winter, Monsoon

    @Column(columnDefinition = "TEXT")
    private String description;

    private Double baseScore; // Default popularity score
}
