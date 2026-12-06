# Decisions

## 2026-12-06 Ignore recordings under 3 seconds for pace
- Decision: Pace is scored only when the spoken time is at least 3 seconds (MIN_SPOKEN_SECONDS in scoring.js).
- Context: A blocked mic or a mic tap gave about 0.1 s, so typed answers got 30,000 words per minute and a pace score of 0.
- Alternatives rejected: Only ignore a blocked mic (would not cover a mic tap); cap wpm (hides real data).
- Consequences: Very short real spoken answers (under 3 s) also skip pace, which is fine.
