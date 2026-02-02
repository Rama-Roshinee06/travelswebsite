package com.travel.dto;

import java.time.LocalDateTime;

public record ResponseDTO<T>(
    boolean success,
    String message,
    T data,
    LocalDateTime timestamp
) {
    public ResponseDTO(String message, T data) {
        this(true, message, data, LocalDateTime.now());
    }
}
