package com.medicaltriage.service;

import com.medicaltriage.model.BookingResponse;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class BookingService {

    // In-memory store: confirmationId -> BookingResponse
    private final Map<String, BookingResponse> bookings = new ConcurrentHashMap<>();

    public BookingResponse createBooking(String slot, String recommendation) {
        String confirmationId = UUID.randomUUID().toString().substring(0, 8);
        BookingResponse booking = new BookingResponse(confirmationId, slot, recommendation);
        bookings.put(confirmationId, booking);
        return booking;
    }

    public Map<String, BookingResponse> getAllBookings() {
        return Map.copyOf(bookings);
    }
}
