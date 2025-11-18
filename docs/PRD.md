# Product Requirements Document (PRD) – Nexus X

## 1. Overview
Nexus X is a cross-platform (iOS/Android) secure communication hub that merges chat, read-only crypto wallet visibility, and in-app access to third-party web services. The product reduces friction for mainstream users entering Web3 by embedding crypto-native utilities inside a familiar messaging experience.

## 2. Goals & Success Metrics
- **Goal 1:** Launch a production-ready messaging experience with secure onboarding for 10k early adopters within six months.
- **Goal 2:** Deliver instant wallet-portfolio lookup (sub-3s response) for pasted addresses across major chains (Ethereum, Polygon, BSC) with >99% accuracy.
- **Goal 3:** Enable one embedded partner service (X Traders) with real-time notification hand-off and <2s latency between trade events and chat alerts.

**Key Metrics**
- 30-day retention ≥ 45% of activated users.
- Average chat delivery latency ≤ 500 ms server-to-client.
- Anonymous-mode usage in ≥ 20% of private chats.
- Zero P1 security incidents post-launch.

## 3. Personas
- **Crypto-Savvy Communicator:** power users managing multiple chains needing consolidated notifications.
- **Small Business Trader:** relies on X Traders for P2P deals and needs trusted comms.
- **Privacy-Seeking User:** values anonymous modes and ephemeral chat history.

## 4. User Stories
1. As a user, I sign up with my phone number and confirm via SMS to access Nexus X.
2. As a user, I enroll biometric unlock so that only I can open the app.
3. As a user, I create individual and group chats (up to 300 members) with multimedia sharing and pinned conversations.
4. As a user, I toggle anonymous mode when starting a chat and prevent recipients from seeing my profile data.
5. As a user, I paste a wallet address, view balances per chain/token, and expand/collapse wallets.
6. As a user, I receive Nexus Connect notifications from X Traders trade events inside my chat feed and tap through to the embedded web view.
7. As an admin, I configure retention defaults (auto-delete) and review audit logs for compliance.

## 5. Feature Requirements
### 5.1 Chat & Messaging
- Mobile-number onboarding with SMS OTP.
- Persistent login with optional logout.
- Individual and group chat rooms (max 300 participants).
- Features: archive, hide, pin, delete, create group, multimedia attachments (images/camera, contacts, files, wallet addresses).
- Auto-delete toggle per chat with configurable duration.

### 5.2 Contacts
- Contacts tab with search, add, favorites, last-online indicators.
- Contact-based chat initiation; handle assignment in settings.

### 5.3 Wallet Integration (Read-Only)
- Wallet tab showing list of pasted wallet addresses.
- Each wallet summarises USD balance; expandable breakdown per chain/token, including quantities and USD conversions.
- External indexer integrations (Infura/Alchemy/third-party APIs) for live balances.

### 5.4 Nexus Connect
- App-embedded catalog of partner services (initially X Traders).
- Icons grid with metadata (name, description, status badge).
- In-app webview container with secure session hand-offs.
- Bi-directional notification channel: partner events trigger Nexus push/chat messages with deep links back to the partner flow.

### 5.5 Settings & Privacy
- Profile handles, biometric toggle, notification preferences, auto-delete defaults.
- Anonymous mode toggle per chat; hides profile metadata and last-online from recipients.

## 6. Assumptions & Dependencies
- SMS provider (e.g., Twilio) availability for supported countries.
- Wallet data providers offer reliable APIs and rate limits for target scale.
- X Traders exposes webhook/Socket endpoints for trade events.
- App Store/Play Store approval timelines align with release plan.

## 7. Risks
- Regulatory scrutiny on crypto integrations.
- Latency spikes for wallet data due to third-party providers.
- Security vulnerabilities in anonymous mode or data retention.
- App-store review delays for embedded web services.

## 8. Out of Scope (MVP)
- Custodial wallet features or on-chain transactions.
- Cross-platform desktop clients.
- In-app token swaps or direct payments.
- Public channels/live streaming.
