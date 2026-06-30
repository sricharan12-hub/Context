# Sensitivity Tiering & Boundary Rules for Ingestion Signals (Design Proposal)

## Overview
This document describes the strict input filters that prevent third-party apps
from polluting Memact profiles with sensitive raw data during contribution. The
implementation lives in `src/engine.mjs` (`SENSITIVITY_TIERS`,
`classifyFieldSensitivity`, `applySensitivityBoundaries`) and is wired into the
raw-signal ingestion path of `shapeContextProposal`.

## The Problem
Apps contribute raw activity signals. A signal payload may carry raw GPS
coordinates or financial quantities (salary, account balance) that should never
land in a durable profile. We need a deterministic filter that drops this data
at normalization time, before it ever becomes reviewable memory.

## Sensitivity Tiers
Every ingestion field is assigned one of three tiers:

| Tier | Behaviour |
| --- | --- |
| `public` | Safe to ingest as-is. |
| `internal` | Retained but flagged (reserved for future review flows). |
| `restricted` | Raw value is **dropped** during normalization. |

## Boundary Rules (defaults)
A field is classified `restricted` by default when its key matches a boundary
rule **and** the value is a "raw quantity" (a number or numeric-looking string):

- **`raw_coordinates`** — `lat`, `lng`, `lon`, `latitude`, `longitude`, `geo`,
  `gps`, `coord(s)`, `coordinate(s)`.
- **`financial_quantity`** — `salary`, `income`, `net_worth`, `balance`,
  `account_balance`, `bank_balance`, `wage(s)`.

The raw-quantity gate means descriptive values (e.g. `balance: "healthy"`,
`location: "Paris"`) are never dropped by accident.

## Schema Designation (override)
A schema can designate field tiers explicitly, and **schema designation always
wins** over the default boundary rules. Accepted shapes:

- a `Set`/array of restricted field names,
- `{ restricted_fields: [...], internal_fields: [...], public_fields: [...] }`,
- `{ fields: { fieldName: { sensitivity: "restricted" } } }`.

This lets a schema both restrict arbitrary fields (regardless of value shape) and
explicitly lower a boundary-flagged field back to `public` to allow it through.
The schema is supplied via `shapeContextProposal(input, { schema })` or on the
signal itself (`input.schema` / `raw_signal.schema`).

## Guarantees
- **Non-destructive:** input payloads are never mutated; filtering returns a new
  object.
- **Transparent:** dropped fields are reported on the proposal as
  `dropped_fields` (`{ path, field, tier, reason }`) and an extra guardrail note
  is added so the user/app can see what was removed.
- **Deterministic:** classification depends only on the key, value, and schema.
