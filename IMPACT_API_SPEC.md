# Impact Tab API Specification

Backend reference for the Impact tab frontend data requirements.

## Authentication

All endpoints require a valid JWT token sent as an HttpOnly cookie. The cookie is set by `POST /auth/login` and included automatically by the browser on subsequent requests.

---

## Endpoints

### 1. GET /users/me

Returns the authenticated user's profile, tier status, and points summary.

**Response Shape:**

```json
{
  "name": "string",
  "tier": "string",
  "tierColor": "string",
  "percentile": "string",
  "availablePoints": "number",
  "lifetimePoints": "number",
  "nextTier": "string",
  "nextTierThreshold": "number",
  "pointsToNextTier": "number",
  "buildingPercentile": "number"
}
```

**Sample Seed Data:**

```json
{
  "name": "Eco-Warrior",
  "tier": "Gold",
  "tierColor": "#EF9F27",
  "percentile": "Top 5%",
  "availablePoints": 2280,
  "lifetimePoints": 12400,
  "nextTier": "Diamond",
  "nextTierThreshold": 10000,
  "pointsToNextTier": 7720,
  "buildingPercentile": 92
}
```

---

### 2. GET /users/me/badges

Returns the list of badges for the authenticated user, including both earned and in-progress badges.

**Response Shape:**

```json
[
  {
    "id": "string",
    "icon": "string",
    "name": "string",
    "progress": "string",
    "earned": "boolean"
  }
]
```

**Sample Seed Data:**

```json
[
  { "id": "1", "icon": "fire", "name": "Login Streak", "progress": "7 days", "earned": true },
  { "id": "2", "icon": "bottle", "name": "Bottles Recycled", "progress": "25 bottles", "earned": true },
  { "id": "3", "icon": "clothing", "name": "Clothing Donated", "progress": "5 items", "earned": true },
  { "id": "4", "icon": "graduation", "name": "Talks Attended", "progress": "3 talks", "earned": true },
  { "id": "5", "icon": "bike", "name": "Bike Commuter", "progress": "6/10 rides", "earned": false },
  { "id": "6", "icon": "salad", "name": "Meat-free Meals", "progress": "9/15 meals", "earned": false }
]
```

> **Note:** The frontend mock data uses emoji characters directly for `icon`. The backend should return a string key (e.g. `"fire"`, `"bottle"`) and let the frontend map it to the appropriate emoji or icon asset.

---

### 3. GET /users/me/actions

Returns recent sustainability actions logged by the authenticated user, ordered by most recent first.

**Response Shape:**

```json
[
  {
    "id": "string",
    "title": "string",
    "time": "string",
    "points": "number",
    "icon": "string"
  }
]
```

**Sample Seed Data:**

```json
[
  { "id": "1", "title": "Recycled PET Bottles", "time": "Today, 2:45 PM", "points": 50, "icon": "recycle" },
  { "id": "2", "title": "Reusable Cup at Cafe", "time": "Yesterday, 9:12 AM", "points": 30, "icon": "coffee" },
  { "id": "3", "title": "Meat-free Monday Bonus", "time": "Oct 23, 1:20 PM", "points": 100, "icon": "salad" }
]
```

> **Note:** The `time` field uses relative/human-readable strings in the mock data. The backend should return ISO 8601 timestamps and let the frontend handle display formatting.

---

## Tier System

Tiers are ordered by lifetime points thresholds:

| Tier     | Minimum Lifetime Points |
|----------|------------------------|
| Silver   | 0                      |
| Gold     | 5,000                  |
| Diamond  | 10,000                 |
| Platinum | 25,000                 |

Progression order: **Silver < Gold < Diamond < Platinum**

- `tier` reflects the user's current tier based on `lifetimePoints`.
- `nextTier` is the tier immediately above the current one (null if Platinum).
- `nextTierThreshold` is the lifetime points required to reach `nextTier`.
- `pointsToNextTier` equals `nextTierThreshold - lifetimePoints` (clamped to 0 if already met).
- `tierColor` is a hex color associated with the current tier, used for UI accents.
