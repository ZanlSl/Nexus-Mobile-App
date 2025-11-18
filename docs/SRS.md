# Software Requirements Specification (SRS) – Nexus X

## 1. Introduction
### 1.1 Purpose
Define functional and non-functional requirements for the Nexus X mobile client (Expo/React Native) and Node.js backend (Socket.io, PostgreSQL) to ensure consistent implementation.

### 1.2 Scope
System provides secure chat, read-only wallet portfolios, and embedded web services (Nexus Connect) with realtime notifications, operating on iOS/Android with a Node backend deployed on cloud infrastructure.

### 1.3 References
- PRD in `/docs/PRD.md`
- Architecture overview in `/docs/architecture.md`

## 2. Overall Description
### 2.1 Product Perspective
- **Client:** React Native app packaged with Expo, consuming REST + WebSocket APIs.
- **Server:** Node.js/Express REST API + Socket.io gateway, PostgreSQL persistence, Redis cache (future), integration adapters for SMS and wallet data providers.
- **Shared Types:** Located in `packages/shared` for DTO parity.

### 2.2 User Classes
- Registered user (standard, anonymous mode user)
- Group admin
- System administrator (ops/support)

### 2.3 Operating Environment
- Mobile: iOS 14+, Android 10+, Expo runtime.
- Backend: Node 20 LTS, PostgreSQL 15+, Redis 7 (optional), deployed on containerized infrastructure (ECS/Kubernetes).

### 2.4 Constraints
- Regional SMS regulations and per-country verification rules.
- App store policy compliance for crypto/Web3 apps.
- GDPR/CCPA data minimization for personal data.

## 3. System Features & Requirements
### 3.1 Authentication & Onboarding
**Description:** Phone-number registration with SMS OTP and optional biometric unlocking.
- R-3.1.1: System must validate E.164 formatted numbers and send OTP via SMS provider.
- R-3.1.2: OTP expires after 5 minutes and 5 attempts.
- R-3.1.3: Client must store auth tokens securely (SecureStore/Keychain/Keystore).
- R-3.1.4: Biometric toggle persists per device; fallback to PIN.

### 3.2 Contacts Module
- R-3.2.1: Display contacts list with search, add contact workflow, favorites, and last-seen timestamp.
- R-3.2.2: CRUD operations exposed through REST endpoints secured by JWT.
- R-3.2.3: Last-online events emitted through Socket.io presence channel.

### 3.3 Chat & Messaging
- R-3.3.1: Support individual/group chat creation up to 300 members.
- R-3.3.2: Messages persisted in PostgreSQL with attachments metadata stored in object storage (S3/GCS) and referenced by signed URLs.
- R-3.3.3: Socket.io ensures real-time delivery with ACK and retry for offline clients.
- R-3.3.4: Archive, hide, pin flags stored per user conversation state.
- R-3.3.5: Auto-delete timer per chat (range 5 min–30 days) enforced by background job.
- R-3.3.6: Anonymous mode masks sender metadata (display handle, avatar) for targeted chats.

### 3.4 Wallet Viewer
- R-3.4.1: Users submit wallet addresses (no private keys) for supported chains.
- R-3.4.2: Backend queries indexer APIs, caches for 60 seconds, and returns totals in USD using pricing oracles.
- R-3.4.3: UI renders per-wallet cards with expandable chain/token breakdowns.

### 3.5 Nexus Connect
- R-3.5.1: Partner catalog served via REST; entries include icon URL, description, launch URL.
- R-3.5.2: Embedded webview loads partner service with secure token appended.
- R-3.5.3: Partner events (e.g., X Traders trade updates) received via webhook/Socket, transformed into Nexus chat notifications with deep links.

### 3.6 Settings & Preferences
- R-3.6.1: Manage handles, notification preferences, biometric toggle, and auto-delete defaults.
- R-3.6.2: Anonymous mode toggle accessible when initiating chats.
- R-3.6.3: Audit logs tracked for sensitive changes.

## 4. External Interface Requirements
- **REST API:** JSON over HTTPS, JWT bearer auth.
- **WebSocket:** Socket.io namespace `/chat` for messaging, `/presence` for status.
- **Push Notifications:** APNs/FCM for offline alerts.
- **Third-Party:** SMS provider API, wallet indexers, partner webhooks.

## 5. Non-Functional Requirements
- **Performance:** Chat latency < 500 ms end-to-end; wallet lookup < 3 s; API throughput 1k req/min baseline.
- **Scalability:** Horizontal scaling via stateless services and load-balanced Socket.io with Redis adapter.
- **Availability:** 99.5% monthly uptime; graceful degradation for wallet APIs.
- **Security:** TLS 1.2+, OWASP MASVS compliance, encrypted data at rest, RBAC for admin endpoints.
- **Privacy:** GDPR-compliant data minimization, explicit consent for notifications.
- **Maintainability:** Code coverage ≥ 70%; lint + type checks enforced in CI.
- **Localization:** Support English at launch; architecture ready for i18n.

## 6. Data Requirements
- PostgreSQL schemas for users, contacts, chats, messages, attachments, wallets, partner sessions.
- Object storage buckets for media.
- Audit logs retained 365 days.

## 7. Acceptance Criteria
- All functional requirements implemented with automated tests (unit/integration/E2E) covering critical flows.
- Load tests demonstrating latency targets.
- Security review completed with zero critical findings.
- App store builds pass QA checklist.

## 8. Appendices
- See `/docs/Data-Models.md` and `/docs/API-Contract.md` for details.
