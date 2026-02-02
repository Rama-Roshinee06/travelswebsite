package com.travel;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@org.springframework.cache.annotation.EnableCaching
public class TravelBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(TravelBackendApplication.class, args);
    }

}
