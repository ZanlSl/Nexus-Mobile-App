# API Contract – Nexus X (OpenAPI Skeleton)

```yaml
openapi: 3.1.0
info:
  title: Nexus X Platform API
  version: 0.1.0
  description: REST + WebSocket endpoints for Nexus X mobile clients.
servers:
  - url: https://api.nexusx.app/v1
  - url: https://staging.api.nexusx.app/v1
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
  schemas:
    User:
      type: object
      properties:
        id:
          type: string
          format: uuid
        phoneNumber:
          type: string
        handle:
          type: string
        anonymousMode:
          type: boolean
    Chat:
      type: object
      properties:
        id:
          type: string
        type:
          type: string
          enum: [direct, group]
        members:
          type: array
          items:
            $ref: '#/components/schemas/User'
        pinned:
          type: boolean
    Message:
      type: object
      properties:
        id:
          type: string
        chatId:
          type: string
        senderId:
          type: string
        content:
          type: string
        attachments:
          type: array
          items:
            $ref: '#/components/schemas/Attachment'
        createdAt:
          type: string
          format: date-time
    Attachment:
      type: object
      properties:
        id:
          type: string
        type:
          type: string
          enum: [image, file, contact, wallet]
        uri:
          type: string
        metadata:
          type: object
    Wallet:
      type: object
      properties:
        id:
          type: string
        address:
          type: string
        chain:
          type: string
        totalUsd:
          type: number
        positions:
          type: array
          items:
            $ref: '#/components/schemas/WalletPosition'
    WalletPosition:
      type: object
      properties:
        token:
          type: string
        balance:
          type: string
        usdValue:
          type: number
paths:
  /auth/request-otp:
    post:
      summary: Request SMS OTP for login/signup.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                phoneNumber:
                  type: string
              required: [phoneNumber]
      responses:
        '204':
          description: OTP sent.
  /auth/verify-otp:
    post:
      summary: Verify OTP and issue tokens.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                phoneNumber:
                  type: string
                code:
                  type: string
              required: [phoneNumber, code]
      responses:
        '200':
          description: Auth tokens.
          content:
            application/json:
              schema:
                type: object
                properties:
                  accessToken:
                    type: string
                  refreshToken:
                    type: string
  /chats:
    get:
      security:
        - bearerAuth: []
      summary: List user chats.
      responses:
        '200':
          description: Paginated chats.
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Chat'
    post:
      security:
        - bearerAuth: []
      summary: Create chat (direct or group).
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                type:
                  type: string
                memberIds:
                  type: array
                  items:
                    type: string
              required: [type, memberIds]
      responses:
        '201':
          description: Chat created.
  /chats/{chatId}/messages:
    get:
      security:
        - bearerAuth: []
      parameters:
        - name: chatId
          in: path
          required: true
          schema:
            type: string
      summary: Fetch messages in a chat.
      responses:
        '200':
          description: Message list.
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Message'
    post:
      security:
        - bearerAuth: []
      summary: Send a message.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                content:
                  type: string
                attachments:
                  type: array
                  items:
                    $ref: '#/components/schemas/Attachment'
              required: [content]
      responses:
        '201':
          description: Message sent.
  /wallets:
    post:
      security:
        - bearerAuth: []
      summary: Register wallet address to view portfolio.
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                address:
                  type: string
                chains:
                  type: array
                  items:
                    type: string
              required: [address]
      responses:
        '202':
          description: Wallet queued for sync.
    get:
      security:
        - bearerAuth: []
      summary: Get wallet summaries for user.
      responses:
        '200':
          description: Wallet data.
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Wallet'
  /connect/services:
    get:
      security:
        - bearerAuth: []
      summary: List Nexus Connect services.
      responses:
        '200':
          description: Service catalog.
  /connect/x-traders/events:
    post:
      summary: Webhook endpoint for partner event ingestion.
      security: []
      responses:
        '202':
          description: Event accepted.
```

> Note: WebSocket namespaces `/socket.io/chat` and `/socket.io/presence` follow Socket.io event contracts documented in code (`packages/shared`).
