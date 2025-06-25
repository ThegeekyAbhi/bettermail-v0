# Email Management Backend API Documentation

## Authentication

### Register
- **POST** `/user/register`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "yourpassword"
}
```
- **Response:** `{ message, user, token }`

### Login
- **POST** `/user/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "yourpassword"
}
```
- **Response:** `{ message, user, token }`

---

## IMAP Account Management

### Add IMAP Account
- **POST** `/imap/add`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "account_mail": "your.email@example.com",
  "account_pass": "imapPassword",
  "imap_host": "imap.example.com",
  "user_port": 993,
  "tls": true
}
```
- **Response:** `{ ...account }`

### Update IMAP Account
- **PUT** `/imap/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Body:** (same as add)
- **Response:** `{ ...account }`

### Delete IMAP Account
- **DELETE** `/imap/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** `204 No Content`

---

## Email Operations

### Sync Emails
- **POST** `/email/sync`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** `{ message }`

### Start IMAP Listener
- **POST** `/email/start-listener`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** `{ message }`

### Search Emails
- **POST** `/email/search`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "query": "search text"
}
```
- **Response:** `{ results: [...] }`

### Summarize Thread (AI)
- **POST** `/email/summarize`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "thread": "full email thread text"
}
```
- **Response:** `{ summary }`

### Categorize Emails (AI)
- **POST** `/email/categorize`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "emails": [ ... ]
}
```
- **Response:** `{ categories }`

---

## Webhook Management

### Add Webhook URL
- **POST** `/user/webhook`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "webhook_url": "https://hooks.slack.com/services/..."
}
```
- **Response:** `{ message }`

### Delete Webhook URL
- **DELETE** `/user/webhook`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "webhook_url": "https://hooks.slack.com/services/..."
}
```
- **Response:** `{ message }`

---

## Notes
- All protected routes require a valid JWT in the `Authorization` header.
- All responses are JSON.
- Error responses follow the format: `{ message: string }` or `{ errors: object }` for validation errors.

---
