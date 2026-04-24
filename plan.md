### Objective

Build a lightweight web-based system that integrates with Notion to automate daily computer science study task selection and tracking.

The system should expose:

1. A **Task Generation Form**
2. A **Dashboard to view and manage selected tasks**

---

### Notion Database Schema (Source of Truth)

The system will integrate with a Notion database having the following properties:

* `Name` (Title)
* `Subject` (Select / Multi-select)
* `Date` (Date) → Represents last assigned / practiced date
* `Link` (URL)
* `Status` (Select: e.g., Not Started, In Progress, Done)
* `Priority` (Number: 0–5)
* `Difficulty` (Select: Low, Mid, High)

---

### Feature 1: Task Generation Form

#### Requirements

Create a form UI with the following inputs:

1. **Number of Topics**

   * Type: Number input
   * Range: 1–10
   * Default: 10

2. **Subjects**

   * Type: Multi-select dropdown
   * Options: Derived dynamically from Notion DB
   * Default: All subjects selected

---

#### Behavior

On form submission:

1. Fetch all entries from Notion DB where:

   * `Status != Done`

2. Apply filtering:

   * If subjects selected → filter by `Subject IN selected subjects`

3. Apply selection logic:

   * Randomize results OR
   * Prefer higher `Priority` (weighted randomness preferred)

4. Select `N` topics (based on input count)

5. Update selected rows in Notion:

   * Set `Date = today`
   * Optionally set `Status = Not Started` (if empty)

6. Return selected topics to frontend

---

### Feature 2: Dashboard

#### Requirements

Display all topics where:

* `Date == today`

---

#### UI Elements

Each task card/row should show:

* Name
* Subject
* Difficulty
* Priority
* Link (clickable)
* Status

---

#### Interactions

* User can update `Status`:

  * Not Started → In Progress → Done

* Changes should sync back to Notion immediately

---

### API Design

#### Endpoint: Generate Tasks

`POST /api/generate-tasks`

Request Body:

```json
{
  "count": 5,
  "subjects": ["DSA", "DB"]
}
```

Response:

```json
{
  "tasks": [...]
}
```

---

#### Endpoint: Get Today’s Tasks

`GET /api/today-tasks`

---

#### Endpoint: Update Task Status

`PATCH /api/task/:id`

Body:

```json
{
  "status": "Done"
}
```

---

### Selection Strategy (Important)

Implement weighted selection:

* Higher `Priority` → higher chance
* Older `Date` → higher chance
* Add randomness to avoid deterministic picks

---

### Constraints

* Must use Notion API as the single source of truth
* No local database
* Secure API key handling (server-side only)
* Response time should be < 2 seconds for typical dataset (~100–500 rows)

---

### Tech Stack (Preferred)

* Frontend: React / Next.js
* Backend: Next.js API routes or Express
* Notion SDK: official client

---

### Optional Enhancements (if time permits)

* Streak tracking (based on daily completion)
* XP system based on Difficulty
* Prevent repetition (avoid recently picked topics)
* Loading states + optimistic UI updates

---

### Deliverables

* Functional UI (Form + Dashboard)
* Working Notion integration
* Clean, modular API structure
* Environment variable setup for Notion API

---

### Success Criteria

* User can generate tasks in one click
* Tasks appear instantly in dashboard
* Status updates reflect in Notion
* System behaves deterministically with no duplicate selections
