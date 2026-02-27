package com.medicaltriage.model;

import jakarta.validation.constraints.NotBlank;

public record BookingRequest(
    @NotBlank(message = "Slot must not be blank")
    String slot,
    @NotBlank(message = "Recommendation must not be blank")
    String recommendation
) {}
