package com.medicaltriage.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class SlotCalculationServiceTest {

    private SlotCalculationService service;

    @BeforeEach
    void setUp() {
        service = new SlotCalculationService();
    }

    // ─── isCliniciansAvailable ────────────────────────────────────────────────

    @Test
    void clinician_isAvailable_duringNormalWorkHours() {
        // Start 08:00, checking 09:00 (before break at 12:00)
        assertThat(service.isCliniciansAvailable(LocalTime.of(8, 0), LocalTime.of(9, 0))).isTrue();
    }

    @Test
    void clinician_isUnavailable_beforeStartTime() {
        assertThat(service.isCliniciansAvailable(LocalTime.of(9, 0), LocalTime.of(8, 30))).isFalse();
    }

    @Test
    void clinician_isUnavailable_afterEndTime() {
        // Start 08:00, end 16:00; checking 16:01
        assertThat(service.isCliniciansAvailable(LocalTime.of(8, 0), LocalTime.of(16, 1))).isFalse();
    }

    @Test
    void clinician_isUnavailable_exactlyAtEndTime() {
        // Start 08:00, end 16:00; checking exactly 16:00
        assertThat(service.isCliniciansAvailable(LocalTime.of(8, 0), LocalTime.of(16, 0))).isFalse();
    }

    @Test
    void clinician_isUnavailable_duringBreak() {
        // Start 08:00, break 12:00–13:00
        assertThat(service.isCliniciansAvailable(LocalTime.of(8, 0), LocalTime.of(12, 0))).isFalse();
        assertThat(service.isCliniciansAvailable(LocalTime.of(8, 0), LocalTime.of(12, 30))).isFalse();
    }

    @Test
    void clinician_isAvailable_atBreakEnd() {
        // Start 08:00, break 12:00–13:00; checking 13:00 (break is over)
        assertThat(service.isCliniciansAvailable(LocalTime.of(8, 0), LocalTime.of(13, 0))).isTrue();
    }

    @Test
    void clinician_isAvailable_justBeforeBreak() {
        // Start 08:00, break starts 12:00; checking 11:45
        assertThat(service.isCliniciansAvailable(LocalTime.of(8, 0), LocalTime.of(11, 45))).isTrue();
    }

    @Test
    void clinician_startAt_0930_break_1330_to_1430() {
        // Start 09:30, break 13:30–14:30
        assertThat(service.isCliniciansAvailable(LocalTime.of(9, 30), LocalTime.of(13, 30))).isFalse();
        assertThat(service.isCliniciansAvailable(LocalTime.of(9, 30), LocalTime.of(14, 0))).isFalse();
        assertThat(service.isCliniciansAvailable(LocalTime.of(9, 30), LocalTime.of(14, 30))).isTrue();
    }

    // ─── isAtLeastOneCliniciansAvailable ─────────────────────────────────────

    @Test
    void atLeastOneAvailable_at_0800() {
        // All clinicians start at 08:00 or later; only the 08:00 clinician covers this
        assertThat(service.isAtLeastOneCliniciansAvailable(LocalTime.of(8, 0))).isTrue();
    }

    @Test
    void atLeastOneAvailable_at_0830() {
        // 08:00 and 08:30 clinicians available
        assertThat(service.isAtLeastOneCliniciansAvailable(LocalTime.of(8, 30))).isTrue();
    }

    @Test
    void atLeastOneAvailable_duringFirstCliniciansBreak() {
        // 08:00 clinician on break 12:00–13:00, but others (08:30, 09:00, 09:30) still available
        assertThat(service.isAtLeastOneCliniciansAvailable(LocalTime.of(12, 0))).isTrue();
    }

    @Test
    void noOneAvailable_after_1730_when_all_clinicians_finished() {
        // 09:30 clinician ends at 17:30; after that no one available
        assertThat(service.isAtLeastOneCliniciansAvailable(LocalTime.of(17, 30))).isFalse();
    }

    @Test
    void atLeastOneAvailable_at_1700() {
        // 09:30 clinician works until 17:30, so 17:00 is within their window
        assertThat(service.isAtLeastOneCliniciansAvailable(LocalTime.of(17, 0))).isTrue();
    }

    // ─── getSlotsForDay ────────────────────────────────────────────────────────

    @Test
    void slotsForDay_excludesPastSlots() {
        LocalDate today = LocalDate.now();
        // Set now to 10:00; slots at 08:00, 08:15, etc. should be excluded
        LocalDateTime now = LocalDateTime.of(today, LocalTime.of(10, 0));
        List<LocalDateTime> slots = service.getSlotsForDay(today, now);

        assertThat(slots).allMatch(s -> !s.isBefore(now));
    }

    @Test
    void slotsForDay_includesAllFutureSlotsForFutureDay() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);
        LocalDateTime now = LocalDateTime.now();
        List<LocalDateTime> slots = service.getSlotsForDay(tomorrow, now);

        // Should start at 08:00 and be 15-min increments
        assertThat(slots).isNotEmpty();
        assertThat(slots.getFirst().toLocalTime()).isEqualTo(LocalTime.of(8, 0));
    }

    @Test
    void slotsForDay_noneReturnedAfterClinicClose() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);
        LocalDateTime now = LocalDateTime.now();
        List<LocalDateTime> slots = service.getSlotsForDay(tomorrow, now);

        assertThat(slots).allMatch(s -> !s.toLocalTime().isAfter(LocalTime.of(17, 45)));
    }

    @Test
    void slotsForDay_slotsAre15MinutesApart() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);
        LocalDateTime now = LocalDateTime.now();
        List<LocalDateTime> slots = service.getSlotsForDay(tomorrow, now);

        for (int i = 1; i < slots.size(); i++) {
            long diffMins = java.time.Duration.between(slots.get(i - 1), slots.get(i)).toMinutes();
            assertThat(diffMins).isEqualTo(15);
        }
    }

    // ─── getAvailableSlots ────────────────────────────────────────────────────

    @Test
    void getAvailableSlots_returnsOnlyFutureSlots() {
        LocalDateTime now = LocalDateTime.now();
        List<String> slots = service.getAvailableSlots(now);

        assertThat(slots).allMatch(s -> {
            LocalDateTime slotTime = LocalDateTime.parse(s,
                java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
            return !slotTime.isBefore(now);
        });
    }

    @Test
    void getAvailableSlots_returnsUpToThreeDaysAhead() {
        LocalDateTime now = LocalDateTime.now();
        LocalDate maxDate = now.toLocalDate().plusDays(3);
        List<String> slots = service.getAvailableSlots(now);

        assertThat(slots).allMatch(s -> {
            LocalDate slotDate = LocalDate.parse(s.substring(0, 10));
            return !slotDate.isAfter(maxDate);
        });
    }

    @Test
    void getAvailableSlots_formattedAsIso() {
        LocalDateTime now = LocalDateTime.now();
        List<String> slots = service.getAvailableSlots(now);

        // Each slot should match yyyy-MM-ddTHH:mm:ss
        assertThat(slots).allMatch(s -> s.matches("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}"));
    }
}
