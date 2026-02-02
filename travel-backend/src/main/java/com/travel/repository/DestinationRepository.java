package com.travel.repository;

import com.travel.model.Destination;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DestinationRepository extends JpaRepository<Destination, Long> {
    List<Destination> findAllByMinAgeLessThanEqualAndMaxAgeGreaterThanEqual(int age1, int age2);
}
