# HearthScale — Local Network Family Scale

A private, zero-dependency local network web application for mapping and balancing every part of household life:

- **Member Profiles & Roles**: Roles, ongoing responsibilities (with consistency tracking), fixed obligations (work, school, care hours), personal needs, and acts of fulfilling other members' needs.
- **Chores & Assigned Work**: Assign daily/weekly/one-time tasks with effort weights and completion reward points.
- **Goals, Achievements & Rewards**: Track personal and family goals, unlock achievements, and redeem earned points from a customizable Family Reward Catalog.
- **Three Signature Family Scales**:
  1. **Emotional Given / Taken Scale** — Tracks emotional support given vs. received across members.
  2. **Overall Family Fulfillment Scale** — Combines chores completed, ongoing responsibility consistency, and fulfilling other members' needs.
  3. **Overall Value Scale (Income vs. Resources Used)** — Compares monthly income brought in against household resources used, with an optional toggle to include estimated unpaid care/household labor.

## Running on Your Local Network (Home Wi-Fi)

Start the built-in Node.js LAN server (no `npm install` needed — zero external dependencies):

```bash
npm start
```

The terminal prints your local network URL (for example, `http://192.168.1.42:3000`). Open that address on any phone, tablet, or computer connected to the same Wi-Fi network. Changes sync across devices in real time via Server-Sent Events and save automatically to `data/family-state.json`.

You can also open `index.html` directly (or via a static host) to run in standalone browser mode using local storage, with full JSON export/import backup support.
