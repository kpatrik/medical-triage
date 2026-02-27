package com.medicaltriage.service;

import com.medicaltriage.model.AssessmentResponse;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AssessmentService {

    private final SlotCalculationService slotCalculationService;

    public AssessmentService(SlotCalculationService slotCalculationService) {
        this.slotCalculationService = slotCalculationService;
    }

    /**
     * Determines recommendation based on score:
     *  5–7  → Chat
     *  8–11 → Nurse
     * 12–15 → Doctor
     */
    public AssessmentResponse assess(int score) {
        String recommendation = getRecommendation(score);
        List<String> slots = slotCalculationService.getAvailableSlots(LocalDateTime.now());
        return new AssessmentResponse(recommendation, slots);
    }

    String getRecommendation(int score) {
        if (score <= 7) return "Chat";
        if (score <= 11) return "Nurse";
        return "Doctor";
    }
}
