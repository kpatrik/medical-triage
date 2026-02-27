package com.medicaltriage.model;

public record BookingResponse(
    String confirmationId,
    String slot,
    String recommendation
) {}
