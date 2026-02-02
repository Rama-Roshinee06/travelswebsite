package com.travel.dto;

import java.util.List;

public record AuthResponse(
        String token,
        Long id,
        String username,
        String email,
        List<String> roles) {
}
