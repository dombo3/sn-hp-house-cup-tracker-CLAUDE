# House Cup Tracker – CLAUDE.md

## Project Overview

A Harry Potter-themed "House Cup Tracker" ServiceNow application.
Demonstrates the core building blocks of ServiceNow development as a sample project:
Table, Business Rule, Script Include, UI Action, Client Script, Scheduled Job.

**Scope ID:** `x_1397649_hp_hou_1` ← single source of truth, update here if scope changes  
**Platform:** ServiceNow (Fluent / NOW SDK CLI-based development)

---

## Table Structure

### `{scope}_house` → `x_1397649_hp_hou_1_house` (House)
| Field | Type | Notes |
|-------|------|-------|
| name | String | Required. E.g. Gryffindor |
| crest_color | String | Hex code, e.g. #740001 |
| total_points | Integer | Read-only, default 0 |
| head_of_house | String | E.g. Professor McGonagall |

**Seed data:**
- Gryffindor – #740001
- Slytherin – #1a472a
- Hufflepuff – #ecb939
- Ravenclaw – #0e1a40

### `{scope}_point_event` → `x_1397649_hp_hou_1_point_event` (Point Event)
| Field | Type | Notes |
|-------|------|-------|
| house | Reference → `x_1397649_hp_hou_1_house` | Required |
| points | Integer | Required, can be negative |
| reason | String | Required |
| awarded_by | String | E.g. Professor name |
| event_date | Date | Default: today |

---

## Artifacts and Their Responsibilities

### 1. Script Include – `HouseCupUtils`
- `recalculateTotalPoints(houseGlideRecord)` – aggregates points using GlideAggregate, updates `total_points`
- `getLeaderboard()` – returns an array of `{name, total_points}` objects in descending order

### 2. Business Rule – `Update House Total Points`
- Table: `x_1397649_hp_hou_1_point_event`
- Trigger: after insert, after update, after delete
- Calls: `HouseCupUtils.recalculateTotalPoints()`

### 3. UI Action – `Award Points`
- Table: `x_1397649_hp_hou_1_house`
- Form button
- Dialog: points (integer) + reason (string) input fields
- Submit: creates a new `x_1397649_hp_hou_1_point_event` record

### 4. Client Script – Form background color + leaderboard message
- Table: `x_1397649_hp_hou_1_house`
- onLoad: form background color set to `crest_color` value
- onChange (total_points): if > 300 → info message: "This house is leading the Cup!"

### 5. Scheduled Job – `Weekly House Cup Report`
- Runs: every Monday at 08:00
- Logs: `HouseCupUtils.getLeaderboard()` result → `gs.info()`

---

## Coding Conventions

- All server-side data access via **GlideRecord** (no REST API on the server side)
- All scripts are **commented** (what it does and why)
- Script Includes follow the `Class.create()` pattern
- Scope: all artifacts reside in the `x_1397649_hp_hou_1` scope
- Negative points are allowed (deductions are possible)

---

## Development Order (Recommended Steps)

1. **Create tables** – house, point_event (fields, types, seed data)
2. **Script Include** – HouseCupUtils (recalculate + leaderboard logic)
3. **Business Rule** – recalculates after point event
4. **UI Action** – Award Points button + dialog
5. **Client Script** – visual feedback
6. **Scheduled Job** – weekly report

---

## Common Pitfalls to Watch Out For

- The `total_points` field is read-only in the UI, but writable server-side via GlideRecord
- In the delete branch of a Business Rule, `current` is no longer available – read the house reference from `previous`
- For setting background color in a Client Script: `g_form.getElement('...').style.backgroundColor`
- For UI Action dialogs, use ServiceNow `GlideDialogWindow` or `GlideModal`

---

## Status

> Update this section at the beginning/end of each work session!

- [x] Tables created (house, point_event) – `src/fluent/tables/`, build-verified
- [ ] Seed data loaded
- [ ] HouseCupUtils Script Include complete
- [ ] Business Rule complete
- [ ] UI Action complete
- [ ] Client Script complete
- [ ] Scheduled Job complete
- [ ] End-to-end tested
