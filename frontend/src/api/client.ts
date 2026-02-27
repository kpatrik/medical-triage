import { AssessmentResponse, BookingResponse } from '../types';

const BASE_URL = '/api';

export async function submitAssessment(score: number): Promise<AssessmentResponse> {
  const res = await fetch(`${BASE_URL}/assessment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ score }),
  });
  if (!res.ok) throw new Error(`Assessment failed: ${res.statusText}`);
  return res.json();
}

export async function submitBooking(slot: string, recommendation: string): Promise<BookingResponse> {
  const res = await fetch(`${BASE_URL}/booking`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slot, recommendation }),
  });
  if (!res.ok) throw new Error(`Booking failed: ${res.statusText}`);
  return res.json();
}
