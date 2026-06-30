# Contradiction Resolution for Overlapping Claim Classes (Design Proposal)

## Overview
This document describes how Memact Context resolves conflicts when a short-term
**Intent** contradicts a long-term **Habit** or **Preference** on the same
overlapping key. The implementation lives in `src/context-matcher.mjs`
(`resolveContradictions`, `resolveActiveClaims`, `CLAIM_CLASSES`).

## The Problem
A user normally travels to Tokyo (a long-term Habit), but right now states an
Intent to book a hotel in Paris for an upcoming trip. Both claims target the
same overlap key (`travel.destination`) with different values. The system must
honour the Intent for the duration of the active task **without overwriting** the
Habit, so that once the trip is over the Habit transparently reapplies.

## Claim Classes & Priority
Claims are typed by `class` (or inferred): an Intent that carries an expiry
outranks a Preference, which outranks a Habit.

| Class | Horizon | Priority |
| --- | --- | --- |
| `intent` | short-term, usually time-bounded | 3 |
| `preference` | long-term, explicitly stated | 2 |
| `habit` | long-term, behaviourally observed | 1 |

A claim with no explicit class is treated as an Intent if it carries an expiry
(`expires_at` / `valid_until`), otherwise as a Habit.

## Resolution Trees
`resolveContradictions(claims, { now })` groups claims by overlap key
(`field_path` | `key` | `path`) and returns one **resolution tree** per key:

- `contradiction` — whether two or more *active* claims disagree.
- `active_claim` / `active_value` — the winning claim for the current task window.
- `override_expires_at` — when the winning Intent lapses.
- `nodes[]` — every claim with `active` / `expired` / `overridden` flags and a
  `preserved` flag confirming the long-term value was retained.

### Key guarantees
- **Non-destructive:** input claim objects are never mutated. Overridden Habits
  keep their original value, so they reactivate automatically once the Intent
  expires (an expired Intent simply drops out of the active set).
- **Deterministic:** ranking is priority → latest expiry → most recent
  observation → value, and trees are sorted by key, so output is stable.

## Consuming the Result
`resolveActiveClaims(claims, { now })` flattens the trees to the single effective
claim per key, annotated with the long-term claims it currently `overrides`. This
produces a coherent, non-contradictory context set that can be passed straight
into `matchContextFields()` without an active Intent leaking the suppressed Habit.
