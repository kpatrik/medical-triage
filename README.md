# MediTriage — Medical Triage & Booking Application

A fullstack medical triage and booking application. Patients answer a short questionnaire, receive a care recommendation, and book a 15-minute appointment slot.

---

## Tech Stack

### Frontend

- **React 18 + TypeScript** — Component-based SPA with strong typing
- **Vite** — Fast dev server with HMR; proxy to backend avoids CORS in dev
- **CSS Modules** — Scoped styles per component, zero runtime cost
- **DM Serif Display + DM Sans** — Clean typographic pairing for healthcare context
- No heavy UI libraries — UI is handcrafted for performance and design control

### Backend

- **Java 21 + Spring Boot 3.2** — Industry standard, fast to set up, clean REST support
- **Spring Validation** — Request body validation with clear error messages
- **Maven** — Dependency management and build
- **JUnit 5 + AssertJ** — Expressive unit tests for the scheduling logic

---

## Repository Structure

```
medical-triage/
├── frontend/          # React + TypeScript SPA
│   ├── src/
│   │   ├── api/       # API client + questions data
│   │   ├── hooks/     # useWaitTime
│   │   ├── pages/     # Screen components
│   │   └── types/     # Shared TypeScript types
│   └── ...
└── backend/           # Spring Boot REST API
    └── src/
        ├── main/java/com/medicaltriage/
        │   ├── controller/   # REST endpoints + error handler
        │   ├── model/        # Request/response records
        │   ├── service/      # Business logic
        │   └── config/       # CORS configuration
        └── test/java/com/medicaltriage/service/
            └── SlotCalculationServiceTest.java
```

---

## Running the Frontend

**Prerequisites:** Node.js 18+

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:3000** and proxies `/api/*` to `http://localhost:8080`.

---

## Running the Backend

**Prerequisites:** Java 21, Maven 3.9+

```bash
cd backend
mvn spring-boot:run
```

The API runs at **http://localhost:8080**.

## Running Tests

```bash
cd backend
mvn test
```

Tests cover the `SlotCalculationService` in detail — clinician availability, break logic, slot generation, past-slot filtering, and ISO format validation.

---

## API Reference

### `POST /assessment`

Submit a triage score (5–15) and receive a care recommendation plus available slots.

**Request:**

```json
{ "score": 11 }
```

**Response:**

```json
{
  "recommendation": "Nurse",
  "availableSlots": ["2026-02-25T14:00:00", "2026-02-25T14:15:00"]
}
```

Recommendation logic:
| Score | Recommendation |
|-------|---------------|
| 5–7 | Chat |
| 8–11 | Nurse |
| 12–15 | Doctor |

---

### `POST /booking`

Book a selected slot.

**Request:**

```json
{ "slot": "2026-02-25T14:00:00", "recommendation": "Nurse" }
```

**Response:**

```json
{
  "confirmationId": "a3f7c2b1",
  "slot": "2026-02-25T14:00:00",
  "recommendation": "Nurse"
}
```

---

## Scheduling Assumptions

- Clinic operates **08:00–18:00** local time
- **4 clinicians** with staggered start times: 08:00, 08:30, 09:00, 09:30
- Each clinician works **8 hours** total per day
- Each clinician has a **1-hour break exactly 4 hours after starting**
  - Clinician A (08:00): break 12:00–13:00, ends 16:00
  - Clinician B (08:30): break 12:30–13:30, ends 16:30
  - Clinician C (09:00): break 13:00–14:00, ends 17:00
  - Clinician D (09:30): break 13:30–14:30, ends 17:30
- Slots are **15 minutes** apart
- Returns slots for **today + next 3 calendar days**
- Past slots are **excluded** from the response
- Booking is stored **in-memory** (resets on restart)

---

## Application Flow

1. **Login** — Mock authentication (any name + 4+ char password)
2. **Home** — Live wait time indicator; shows upcoming booking if confirmed
3. **Questionnaire** — 5 questions, one at a time; backward navigation + cancel supported
4. **Results** — Recommendation with explanation; available slot picker
5. **Confirmed** — Booking summary with confirmation ID

---

## Assumptions & Trade-offs

- **Mock auth:** The spec says "mock auth is acceptable". Credentials are validated client-side only — no real auth layer.
- **Wait time:** Simulated with a random walk in `useWaitTime.ts`. In production this would come from a queue/scheduling system.
- **In-memory state:** No database; all bookings reset on restart. Acceptable per spec.
- **No double-booking prevention:** Multiple users could book the same slot. Would require a locking/reservation mechanism in production.
- **Timezone:** Slots are calculated in the JVM's local timezone. In production, explicit timezone handling (e.g. `ZoneId`) would be required.
- **Slot availability:** Currently, all non-break, in-hours slots are returned. In production, booked slots would be filtered out.

---

## What I Would Improve Given More Time

- **Real authentication** with JWT tokens
- **Slot reservation / double-booking prevention** using optimistic locking or a booking table
- **Database persistence** (PostgreSQL + Spring Data JPA)
- **Timezone-aware scheduling** using `ZonedDateTime`
- **Frontend tests** with React Testing Library + Vitest
- **Integration tests** for the REST endpoints using MockMvc
- **Accessibility audit** — improve keyboard navigation and screen reader support
- **Animations** with Framer Motion for question transitions
- **Error boundary** in React for graceful UI error recovery
- **Docker Compose** for one-command startup of both services
