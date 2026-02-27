export type RecommendationType = 'Chat' | 'Nurse' | 'Doctor';

export interface Question {
  id: number;
  text: string;
  options: { label: string; score: number }[];
}

export interface AssessmentResponse {
  recommendation: RecommendationType;
  availableSlots: string[];
}

export interface BookingResponse {
  confirmationId: string;
  slot: string;
  recommendation: RecommendationType;
}

export interface Booking {
  confirmationId: string;
  slot: string;
  recommendation: RecommendationType;
}

export type AppScreen = 'login' | 'home' | 'questionnaire' | 'results' | 'confirmed';
