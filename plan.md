# Logistics App Implementation Plan

Build a modern logistics platform with three distinct portals: User (Customer), Dispatcher (Driver), and Administrator. The app features profile creation, shipment requests, delivery management, Paystack payment integration, and bank withdrawal functionality for dispatchers.

## Scope & Non-Goals
- **User Portal:** Profile management, shipment request (pickup/destination), real-time tracking (mocked), payment via Paystack.
- **Dispatcher Portal:** Profile management, available shipments list, delivery acceptance, wallet management, bank withdrawal interface.
- **Admin Portal:** User/Dispatcher management, shipment monitoring, platform revenue overview.
- **Non-Goals:** Real-world GPS tracking (will use simulated progress), backend persistence (client-side state only per session constraints), actual SMS/Email notifications.

## Assumptions
- Persistence will be handled via `localStorage` since Supabase/External DBs are out of scope.
- Paystack integration will use the standard popup/inline JS SDK.
- Bank withdrawal for dispatchers will be a UI-driven simulation of a request to the platform.

## Affected Areas
- **Frontend:** Multi-role routing system, shared UI components (Radix/Shadcn), role-specific dashboards.
- **Payments:** Paystack SDK integration for customer payments.
- **State Management:** LocalStorage-based mock database for users, shipments, and transactions.

## Phases

### Phase 1: Foundation & Navigation
- Setup routing for `/auth`, `/user/*`, `/dispatcher/*`, and `/admin/*`.
- Implement a landing page and role selection.
- **Owner:** frontend_engineer

### Phase 2: Shared UI & Auth (Mock)
- Build shared components: Navbar, Sidebar (role-aware), Profile forms.
- Implement mock registration/login that persists user data to `localStorage`.
- **Owner:** frontend_engineer

### Phase 3: User (Customer) Experience
- Shipment request form (parcel details, pickup, destination).
- Paystack integration for shipment payment.
- Shipment history and status tracking UI.
- **Owner:** frontend_engineer

### Phase 4: Dispatcher Experience
- Dashboard showing "Available Shipments".
- Shipment acceptance and status update flow (In Transit -> Delivered).
- Wallet/Earnings view with "Withdraw to Bank" form.
- **Owner:** frontend_engineer

### Phase 5: Admin Portal
- Dashboard summary (Total shipments, active users).
- Management tables for Users, Dispatchers, and Shipments.
- **Owner:** frontend_engineer

### Phase 6: Polishing & Transitions
- Modern "Premium" styling updates (gradients, subtle animations).
- Empty state handling and loading skeletons.
- **Owner:** quick_fix_engineer

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core application structure and all role-based portals.
2. quick_fix_engineer — Apply final premium styling touches and UI refinements.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4, 5
- **Scope:** Build the entire multi-portal logistics app. Use `localStorage` to simulate a database for users, shipments, and dispatcher wallets.
- **Files:** `src/App.tsx`, `src/components/*`, `src/pages/*`
- **Depends on:** none
- **Acceptance criteria:** Users can book and pay (Paystack mock/test), Dispatchers can accept and "deliver", Admin can see everything.

### 2. quick_fix_engineer
- **Phases:** 6
- **Scope:** Review the UI and enhance the "premium" feel. Adjust spacing, add transitions, and ensure mobile responsiveness is pixel-perfect.
- **Files:** `src/index.css`, `src/components/ui/*`
- **Depends on:** frontend_engineer
- **Acceptance criteria:** App looks professional and matches "modern/premium" requirement.
