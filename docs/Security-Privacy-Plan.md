# Security & Privacy Plan – Nexus X

## 1. Security Objectives
- Protect user identities, chat content, and wallet lookup history using industry best practices (OWASP MASVS).
- Ensure transport and storage encryption for all sensitive data.
- Provide privacy controls (anonymous mode, auto-delete) and compliance with GDPR/CCPA.

## 2. Threat Model (High-Level)
- **Spoofed onboarding** via SIM-swap or OTP interception.
- **Man-in-the-middle** attacks on API/websocket traffic.
- **Unauthorized access** to chat/media data through compromised backend or storage.
- **Partner service compromise** leaking event payloads.
- **Privacy leakage** via metadata (presence, last online).

## 3. Controls
### 3.1 Authentication & Session
- JWT access/refresh tokens with rotating refresh strategy.
- Device binding for refresh tokens; revoke on logout or suspicious activity.
- Biometric unlock leverages platform secure enclave (Keychain/Keystore).
- Rate limiting and CAPTCHA/backoff for OTP requests.

### 3.2 Transport & Storage Security
- HTTPS/TLS 1.2+ for REST; WSS for Socket.io.
- Certificate pinning in mobile app (Expo config) for API endpoints.
- PostgreSQL encrypted at rest; S3 buckets enforce SSE-KMS.
- Secrets managed via cloud secret manager; never hard-coded.

### 3.3 Data Minimization & Retention
- Store only phone number, optional handle, hashed contact metadata.
- Auto-delete timer at conversation level; background jobs purge expired messages & attachments.
- Wallet addresses stored hashed for search plus cleartext for display with restricted access.
- Audit logs retained 12 months; user data deletion handled within 30 days of request.

### 3.4 Application Security
- Input validation and sanitation across REST/WS endpoints.
- Role-based access control for admin tools.
- Static code analysis and dependency scanning in CI (Snyk/GitHub Advanced Security).
- Penetration testing before launch; patch SLA 72 hours for high severity vulnerabilities.

### 3.5 Privacy Features
- Anonymous mode masks profile data, blocks read receipts, hides last-online.
- Auto-delete defaults OFF but encouraged during onboarding.
- Users can export/delete personal data via support workflow (future automation).

### 3.6 Monitoring & Incident Response
- Centralized logging (ELK/OpenSearch) with PII scrubbing.
- Alerting for auth anomalies, webhook failures, elevated error rates.
- Incident response playbooks with severity classification and communication plan.
- Regular tabletop exercises with engineering + ops.

## 4. Compliance Considerations
- GDPR articles 12–23 (data subject rights) supported via support processes.
- COPPA compliance by restricting signups to 18+ (checkbox + legal terms).
- App Store/Play Store privacy nutrition labels kept up-to-date.

## 5. Open Items
- Finalize DPA with SMS, wallet data, and X Traders providers.
- Implement automated data deletion workflows for user-initiated requests.
- Evaluate end-to-end encryption roadmap post-MVP.
