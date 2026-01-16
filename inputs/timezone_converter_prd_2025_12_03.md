# Timezone Converter – Product Requirements Document (PRD)

**Version:** 2025-12-03\
**Filename:** `timezone-converter-PRD-2025-12-03.md`\
**Status:** MVP Completed (Preview UI + Working Conversion Logic)

---

## 1. Overview

The Timezone Converter is a lightweight, browser‑based tool that performs **bi-directional timezone conversion between Taiwan Standard Time (UTC+8) and selected global timezones**. It is designed for fast manual conversion without DST support and works entirely on frontend (HTML + JavaScript), requiring no backend services.

---

## 2. Core Features (MVP)

### ✔ Bi-directional Conversion

- **Block A → Block B**\
  Convert *any selected timezone* to **Taiwan Time**.
- **Block B → Block A**\
  Convert **Taiwan Time** to *any selected timezone*.

### ✔ Manual Conversion Triggers

- Block A button: **Convert → Taiwan**
- Block B button: **Convert → Target**
- Conversion applies *only when clicking the button* (no auto-sync).

### ✔ Field Synchronization

- After conversion, the system updates:
  - Date
  - Time
  - Timezone dropdown (only for the target block)

### ✔ Error Handling

- If date or time is missing → Display alert: **"請完整輸入日期與時間"**
- If timezone parsing fails → Use fallback offset = 0

### ✔ No DST Support (v1)

- Offsets are static based on UTC±HH\:MM.

---

## 3. Supported Timezones (MVP)

| Label    | Offset    |
| -------- | --------- |
| PST      | UTC‑08:00 |
| CST (US) | UTC‑06:00 |
| EST      | UTC‑05:00 |
| UTC      | UTC+00:00 |
| CET      | UTC+01:00 |
| Taiwan   | UTC+08:00 |

All offsets follow the PRD regex format:

```
UTC([+-]\d{2}):(\d{2})
```

---

## 4. Current UI (Preview Version)

A clean, minimal dual‑column layout:

- **Left (Block A):** Original Timezone → Taiwan
- **Right (Block B):** Taiwan → Target Timezone
- Enhanced readability:
  - Font size 16–18px for labels, inputs, selects, buttons
  - Soft white cards with subtle shadows
  - Modern spacing and padding

UI emphasizes clarity and usability.

---

## 5. Technical Specification

### 5.1 Frontend Only

- **HTML5** (single-file deployment)
- **Vanilla JavaScript**
- **Minimal CSS** (inline or embedded)

### 5.2 Conversion Logic

```
HoursDiff = TargetOffsetMinutes − SourceOffsetMinutes
```

Steps:

1. Parse date+time from input.
2. Convert local time into UTC using `sourceOffset`.
3. Apply `targetOffset` to compute the target local time.
4. Write results into the opposite block.

### 5.3 Data Handling

- No storage
- No API calls
- Runs entirely offline

---

## 6. Known Issues / Constraints

- No DST handling
- No city-based timezone selection (only UTC offset groups)
- Only desktop layout optimized (responsive not implemented)

---

## 7. Acceptance Criteria

| Feature               | Criteria                             |
| --------------------- | ------------------------------------ |
| A → Taiwan conversion | Correct date/time appears in Block B |
| Taiwan → Target       | Correct date/time appears in Block A |
| Field sync            | Only updates when button is clicked  |
| Input validation      | Missing data triggers alert          |
| Offset parsing        | Accepts UTC±HH\:MM format            |

---

## 8. Future Enhancements (v2+)

- Automatic real-time syncing (no button required)
- Full IANA timezone support (e.g., America/Chicago)
- DST auto-detection
- RWD / mobile layout
- Meeting time presets
- Visual offset difference timeline
- Debug developer panel

---

## 9. File Information

You may download this document as: ``

