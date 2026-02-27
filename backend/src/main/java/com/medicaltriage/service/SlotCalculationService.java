package com.medicaltriage.service;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

/**
 * Calculates available 15-minute appointment slots given scheduling constraints.
 *
 * Assumptions:
 * - Clinic operates 08:00–18:00 local time
 * - 4 clinicians, each starting at: 08:00, 08:30, 09:00, 09:30
 * - Each clinician works a maximum of 8 hours per day
 * - Each clinician takes a 1-hour break exactly 4 hours after their start time
 * - A slot is available if at least one clinician is not on break and within their 8-hour limit
 * - Slots are generated for today + next 3 calendar days
 * - Past slots are excluded
 * - Slot duration is 15 minutes
 */
@Service
public class SlotCalculationService {

    private static final LocalTime CLINIC_OPEN = LocalTime.of(8, 0);
    private static final LocalTime CLINIC_CLOSE = LocalTime.of(18, 0);
    private static final int SLOT_DURATION_MINUTES = 15;
    private static final int CLINICIAN_WORK_HOURS = 8;
    private static final int BREAK_AFTER_HOURS = 4;
    private static final int BREAK_DURATION_HOURS = 1;
    private static final DateTimeFormatter ISO_FORMAT = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");

    // Clinician start times (offsets from CLINIC_OPEN)
    private static final List<LocalTime> CLINICIAN_START_TIMES = List.of(
        LocalTime.of(8, 0),
        LocalTime.of(8, 30),
        LocalTime.of(9, 0),
        LocalTime.of(9, 30)
    );

    /**
     * Returns all available slots within the next 3 calendar days from now.
     */
    public List<String> getAvailableSlots(LocalDateTime now) {
        List<String> slots = new ArrayList<>();

        LocalDate today = now.toLocalDate();

        for (int dayOffset = 0; dayOffset <= 3; dayOffset++) {
            LocalDate date = today.plusDays(dayOffset);
            List<LocalDateTime> daySlots = getSlotsForDay(date, now);
            for (LocalDateTime slot : daySlots) {
                slots.add(slot.format(ISO_FORMAT));
            }
        }

        return slots;
    }

    /**
     * Returns available slots for a single day, filtered to not be in the past.
     */
    List<LocalDateTime> getSlotsForDay(LocalDate date, LocalDateTime now) {
        List<LocalDateTime> available = new ArrayList<>();

        LocalDateTime slotTime = LocalDateTime.of(date, CLINIC_OPEN);
        LocalDateTime clinicClose = LocalDateTime.of(date, CLINIC_CLOSE);

        while (!slotTime.isAfter(clinicClose.minusMinutes(SLOT_DURATION_MINUTES))) {
            // Skip past slots
            if (!slotTime.isBefore(now)) {
                if (isAtLeastOneCliniciansAvailable(slotTime.toLocalTime())) {
                    available.add(slotTime);
                }
            }
            slotTime = slotTime.plusMinutes(SLOT_DURATION_MINUTES);
        }

        return available;
    }

    /**
     * Checks if at least one clinician is available at the given time of day.
     * A clinician is available if:
     *   1. The time is within their 8-hour working window
     *   2. The time does not fall within their 1-hour break period
     */
    boolean isAtLeastOneCliniciansAvailable(LocalTime time) {
        for (LocalTime startTime : CLINICIAN_START_TIMES) {
            if (isCliniciansAvailable(startTime, time)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Checks whether a clinician with the given start time is available at the given time.
     */
    boolean isCliniciansAvailable(LocalTime clinicianStart, LocalTime time) {
        LocalTime clinicianEnd = clinicianStart.plusHours(CLINICIAN_WORK_HOURS);
        LocalTime breakStart = clinicianStart.plusHours(BREAK_AFTER_HOURS);
        LocalTime breakEnd = breakStart.plusHours(BREAK_DURATION_HOURS);

        // Must be within working hours
        if (time.isBefore(clinicianStart) || !time.isBefore(clinicianEnd)) {
            return false;
        }

        // Must not be during break
        boolean duringBreak = !time.isBefore(breakStart) && time.isBefore(breakEnd);
        return !duringBreak;
    }
}
