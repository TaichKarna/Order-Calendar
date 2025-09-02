# 📅 Production Calendar

A **Production Calendar UI** built with **React, Zustand, and Tailwind CSS**, allowing users to view, create, and interact with production orders on a monthly timeline.  
This project demonstrates a modular, real-world implementation of scheduling with **status tracking, collision detection, and persistence**.

---

## 🚀 Features

### ✅ Calendar View

- Monthly grid layout with **days and production orders**.
- Orders displayed as **color-coded tags**:
  - **Completed** – Solid Green
  - **In Progress** – Solid Blue
  - **Cancelled** – Solid Grey
  - **Planned** – Outline Yellow
- Multiple orders per day supported.
- Navigation controls:
  - Previous / Next month.
  - “This Month” quick jump.
- Toggle between **Monthly** and **Weekly** view.
- Status-based **filtering**.

---

### ✅ Order List Panel

- Side panel listing all orders with:
  - **Order ID** (linked with calendar).
  - **Status Badge** with consistent colors.
  - **Duration** in days.
  - **Progress** (numeric + circular indicator).
- Click to highlight corresponding dates in the calendar.

---

### ✅ Create New Order

- Modal form to add new production orders with:
  - Auto-generated **UUID8 Order ID**.
  - Status (default: **Planned**).
  - Start & End Dates.
  - Area selection (dropdown).
  - Assignee (autocomplete from static list).
- **Collision Detection**: Prevents overlapping orders on the same date & time range.
- Updates reflected in both **calendar** and **side panel** instantly.

---

### ✅ Interactions

- Hover over an order:
  - Tooltip with **Order ID, Status, Duration**.
  - Dim other items (30% opacity).
- Drag-and-drop orders to reschedule across days.
- Empty days gracefully handled.
- Support for 0-day duration orders.

---

### ✅ Data Persistence

- Orders stored in **local storage**.
- Data persists across page refreshes.
- No backend required.

---

## 🛠️ Tech Stack

- **React** – Component-based UI framework.
- **Zustand** – Lightweight state management.
- **Tailwind CSS** – Utility-first styling.
- **TypeScript** – Type-safe components and data models.

---

## 📂 Project Structure

src/
├── components/
│ ├── Calendar.tsx # Monthly/Weekly calendar grid
│ ├── OrderCard.tsx # Reusable order tag component
│ ├── StatusBadge.tsx # Status display with color coding
│ ├── OrderForm.tsx # Create/Update order modal
│ └── Sidebar.tsx # Order list panel
│
├── store/
│ └── ordersStore.ts # Zustand store for global state
│
├── utils/
│ ├── date.ts # Date formatting & helpers
│ └── uuid.ts # UUID8 generator
│
├── types/
│ └── order.ts # Order types & enums
│
└── App.tsx # Main app entry

---

## 📦 Installation & Setup

```bash
# Clone the repo
git clone https://github.com/taichkarna/order-calendar.git

cd production-calendar

# Install dependencies
npm install

# Run development server
npm run dev
```

App will be available at **[http://localhost:5173/](http://localhost:5173/)** (Vite default).

---

## 📸 Screenshots

### Calendar View

![Calendar View](./public/screenshots/calendar-view.png)

---

## 🧪 Edge Cases Handled

- Empty days → show blank grid cell.
- Multiple orders in the same day → stacked tags.
- Orders spanning 0 days (start = end).
- Overlapping orders → collision detection prevents duplicates.
- Local storage persistence.

---

## 🏗️ Requirements

- Node.js >= 18
- npm >= 9

---
