
<p align="center">
  <a href="https://www.loom.com/share/e3d4a29be45d4d1681dbd284d7e56261" target="_blank">
    <img src="https://cdn.loom.com/sessions/thumbnails/e3d4a29be45d4d1681dbd284d7e56261-with-play.jpg" alt="Watch project overview video on Loom" style="max-width: 800px; border-radius: 16px;" />
  </a>
</p>

# ColdBox Email Management System

## Flow of the APP

### Main Application Flow

![Main Application Flow](./README-ASSETS/connection-flow.png)

The complete application workflow includes:

#### User Authentication & IMAP Setup

1. **User Login**: User logs into the system
2. **IMAP Account**: User adds their IMAP account credentials
3. **Email Categorization**: Gemini AI categorizes incoming emails
4. **Elastic Search**: Emails are stored in Elasticsearch database with indexing

#### Email Processing Pipeline

5. **Pinecone Embeddings**: Create and store vector embeddings for sent emails
6. **Background Monitoring**: System runs in IDLE mode, listening for new emails
7. **New Email Handler**: When new emails arrive, the system processes them
8. **AI Suggestions**: Generate intelligent reply suggestions
9. **Elasticsearch Storage**: Classify and store emails with proper indexing
10. **Slack Integration**: Send notifications via Slack webhook

#### Email Data Structure

```json
{
  "email_data": {
    "subject": "string",
    "category": "string",
    "content": "string"
  },
  "category": "interested/spam/work etc",
  "type": "sent/received",
  "userId": "user's uniqueID",
  "emailAddress": "string"
}
```

### AI Suggestions Flow

![AI Suggestions Flow](./README-ASSETS/AI-suggestions.png)

The AI suggestions system works in three main steps:

1. **User Action**: User clicks on an email
2. **Pinecone Integration**: Find related embeddings from Pinecone database based on previous replies by the user
3. **Gemini AI**: Use those embeddings to generate 3-5 appropriate reply suggestions using GEMINI

## Tech Stack

- **Backend**: Node.js with Express & TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Vector Database**: Pinecone for embeddings
- **Search Engine**: Elasticsearch
- **AI Services**: Google Gemini AI
- **Email Protocol**: IMAP for email fetching
- **Notifications**: Slack Webhook integration
- **Package Manager**: Bun
