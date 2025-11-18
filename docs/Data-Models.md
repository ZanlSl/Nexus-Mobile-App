# Data Models & ERD – Nexus X

## 1. Entity Overview
- **User**: Core identity linked to phone number, optional handle, settings, biometric flag, anonymous-mode preference.
- **Contact**: User-to-user relationship with metadata (favorite, alias, last interaction).
- **Chat**: Conversation container (direct/group) with membership table for participants and per-user state.
- **Message**: Chat payload storing content, attachments, encryption metadata, deletion timer.
- **Attachment**: Stored references to media/files/wallet cards.
- **Wallet**: User-linked watchlist entry referencing blockchain address and cached valuations.
- **WalletPosition**: Children rows for per-chain/token holdings.
- **Service**: Nexus Connect partner metadata.
- **ServiceSession**: Secure context tokens per user accessing partner services.
- **EventLog**: Captures partner events translated into chat notifications.
- **AuditLog**: Sensitive action history.

## 2. Relational Schema (PostgreSQL)
| Table | Key Fields | Notes |
| ----- | ---------- | ----- |
| users | id (UUID), phone_number, handle, avatar_url, anonymous_enabled, biometric_enabled | phone_number unique |
| contacts | id, owner_id FK users, contact_user_id FK users, alias, favorite, last_seen | composite unique (owner, contact) |
| chats | id, type (direct/group), created_by, title, auto_delete_ttl, anonymous_mode | |
| chat_members | chat_id FK chats, user_id FK users, role, muted, pinned, archived, hidden | composite PK (chat_id, user_id) |
| messages | id, chat_id, sender_id, body, attachment_ids [], encryption_version, expires_at, created_at | indexes on chat_id+created_at |
| attachments | id, type, storage_key, mime_type, size_bytes, metadata JSONB | |
| wallets | id, user_id, address, label, total_usd, last_synced_at | unique (user_id, address) |
| wallet_positions | id, wallet_id, chain, token_symbol, balance, usd_value | |
| services | id, code, name, description, icon_url, launch_url, status | seed entry for X Traders |
| service_sessions | id, service_id, user_id, token, expires_at | |
| partner_events | id, service_id, external_ref, payload JSONB, status | |
| audit_logs | id, user_id, action, metadata, created_at | |

## 3. ERD (Mermaid)
```mermaid
erDiagram
    USER ||--o{ CONTACT : owns
    USER ||--o{ CHAT_MEMBER : participates
    CHAT ||--o{ CHAT_MEMBER : contains
    CHAT ||--o{ MESSAGE : has
    MESSAGE ||--o{ ATTACHMENT : references
    USER ||--o{ WALLET : tracks
    WALLET ||--o{ WALLET_POSITION : aggregates
    USER ||--o{ AUDIT_LOG : generates
    SERVICE ||--o{ SERVICE_SESSION : issues
    SERVICE ||--o{ PARTNER_EVENT : emits
    PARTNER_EVENT ||--o{ MESSAGE : notifies
```

## 4. Data Flow Notes
- Messages store attachment ids; binary assets live in object storage with signed URLs.
- Wallet data refreshed via asynchronous workers populating `wallet_positions`.
- Partner events transformed into chat messages referencing event payloads for deep link context.
- Audit logs append-only, accessible only by privileged services.
