# API Documentation

## Overview

The RUN YOUR TRIP API provides programmatic access to template generation, management, and marketplace features. All API endpoints use RESTful conventions with JSON request and response bodies.

## Base URL

```
Production: https://your-domain.replit.app/api
Development: http://localhost:5000/api
```

## Authentication

### Replit Auth (OpenID Connect)

The API uses Replit Authentication for secure user access. Sessions are managed server-side with PostgreSQL storage.

#### Authentication Flow
1. User authenticates via Replit OAuth
2. Session created and stored in database
3. Session cookie sent with subsequent requests
4. Automatic session validation on protected endpoints

#### Protected Endpoints
Protected endpoints require valid authentication. Responses for unauthenticated requests:

```json
{
  "message": "Unauthorized"
}
```

## API Endpoints

### Templates

#### Get All Templates
```http
GET /api/templates
```

Query Parameters:
- `category` (optional): Filter by category name

Response:
```json
[
  {
    "id": 1,
    "userId": "user_123",
    "categoryId": 1,
    "name": "Adventure Travel Blog",
    "description": "Beautiful travel blog template",
    "category": "Travel Blog",
    "price": "49.99",
    "status": "published",
    "sales": 15,
    "revenue": "749.85",
    "rating": "4.50",
    "views": 1250,
    "downloads": 45,
    "tags": ["blog", "travel", "responsive"],
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-20T15:45:00Z"
  }
]
```

#### Get Single Template
```http
GET /api/templates/:id
```

Response:
```json
{
  "id": 1,
  "userId": "user_123",
  "name": "Adventure Travel Blog",
  "description": "Beautiful travel blog template",
  "code": "<!DOCTYPE html>...",
  "preview": "data:image/png;base64,...",
  "previewUrl": "https://preview.example.com/template-1",
  "price": "49.99",
  "status": "published",
  "tags": ["blog", "travel", "responsive"]
}
```

#### Create Template
```http
POST /api/templates
```

Request Body:
```json
{
  "name": "Beach Resort Template",
  "description": "Elegant resort website template",
  "category": "Hotel Website",
  "price": "79.99",
  "code": "<!DOCTYPE html>...",
  "tags": ["hotel", "resort", "luxury"]
}
```

Response:
```json
{
  "id": 2,
  "userId": "user_123",
  "categoryId": 6,
  "name": "Beach Resort Template",
  "status": "draft",
  "createdAt": "2024-01-21T09:00:00Z"
}
```

#### Update Template
```http
PATCH /api/templates/:id
```

Request Body (partial update):
```json
{
  "name": "Updated Template Name",
  "price": "59.99",
  "status": "published"
}
```

#### Delete Template
```http
DELETE /api/templates/:id
```

Response:
```json
{
  "success": true
}
```

### Projects

#### Generate Template (AI)
```http
POST /api/generate-template
```

Request Body:
```json
{
  "description": "A modern travel blog with photo galleries and interactive maps",
  "category": "Travel Blog"
}
```

Response:
```json
{
  "project": {
    "id": 15,
    "userId": "user_123",
    "name": "Modern Travel Blog",
    "description": "AI-generated travel blog template",
    "status": "processing",
    "workflowStep": 1,
    "aiPrompt": "A modern travel blog...",
    "createdAt": "2024-01-21T10:00:00Z"
  }
}
```

#### Get Projects
```http
GET /api/projects
```

Response:
```json
[
  {
    "id": 15,
    "userId": "user_123",
    "templateId": 10,
    "name": "Modern Travel Blog",
    "status": "completed",
    "workflowStep": 4,
    "githubUrl": null,
    "deploymentUrl": null,
    "marketplaceUrl": "https://marketplace.example.com/template/10",
    "createdAt": "2024-01-21T10:00:00Z",
    "updatedAt": "2024-01-21T10:15:00Z"
  }
]
```

#### Get Single Project
```http
GET /api/projects/:id
```

### Analytics

#### Get Dashboard Analytics
```http
GET /api/analytics/dashboard
```

Response:
```json
{
  "overview": {
    "totalViews": 5420,
    "totalDownloads": 234,
    "totalRevenue": "11750.50",
    "avgRating": "4.35"
  },
  "dailyStats": {
    "views": 142,
    "downloads": 12,
    "revenue": "348.00"
  },
  "weeklyRevenue": "2450.00"
}
```

#### Get Template Analytics
```http
GET /api/analytics/templates/:id
```

Response:
```json
{
  "templateId": 1,
  "totalViews": 1250,
  "totalDownloads": 45,
  "totalRevenue": "749.85",
  "conversionRate": "3.6%",
  "dailyData": [
    {
      "date": "2024-01-20",
      "views": 85,
      "downloads": 3,
      "revenue": "49.99"
    }
  ]
}
```

#### Track Event
```http
POST /api/analytics/events
```

Request Body:
```json
{
  "eventType": "template_view",
  "templateId": 1,
  "metadata": {
    "source": "marketplace",
    "referrer": "search"
  }
}
```

### Marketplace

#### Get Marketplace Templates
```http
GET /api/marketplace/templates
```

Query Parameters:
- `category`: Filter by category ID
- `minPrice`: Minimum price filter
- `maxPrice`: Maximum price filter
- `search`: Search query
- `sort`: Sort order (popular, newest, price-asc, price-desc, rating)

Response:
```json
{
  "templates": [
    {
      "id": 1,
      "name": "Adventure Travel Blog",
      "description": "Beautiful travel blog template",
      "price": "49.99",
      "rating": "4.50",
      "sales": 15,
      "imageThumbnailUrl": "https://...",
      "tags": ["blog", "travel"]
    }
  ],
  "total": 42,
  "page": 1,
  "limit": 20
}
```

#### Get Trending Templates
```http
GET /api/marketplace/trending
```

Response:
```json
{
  "trending": [
    {
      "id": 5,
      "name": "Tour Booking Platform",
      "trendingScore": 950,
      "sales": 28,
      "views": 2340
    }
  ]
}
```

#### Purchase Template
```http
POST /api/marketplace/purchase
```

Request Body:
```json
{
  "templateId": 1
}
```

Response:
```json
{
  "success": true,
  "downloadUrl": "https://downloads.example.com/template-1.zip",
  "receipt": {
    "transactionId": "txn_abc123",
    "amount": "49.99",
    "purchasedAt": "2024-01-21T11:00:00Z"
  }
}
```

### Workspaces

#### Create Workspace
```http
POST /api/workspaces
```

Request Body:
```json
{
  "name": "Travel Agency Team",
  "description": "Workspace for our travel agency projects"
}
```

#### Get Workspaces
```http
GET /api/workspaces
```

#### Add Team Member
```http
POST /api/workspaces/:id/members
```

Request Body:
```json
{
  "userId": "user_456",
  "role": "editor"
}
```

Roles: `owner`, `admin`, `editor`, `viewer`

#### Create Invitation
```http
POST /api/workspaces/:id/invitations
```

Request Body:
```json
{
  "email": "colleague@example.com",
  "role": "editor"
}
```

### AI Tools

#### Generate Image
```http
POST /api/ai/generate-image
```

Request Body:
```json
{
  "prompt": "Tropical beach sunset with palm trees",
  "size": "1024x1024",
  "style": "vivid",
  "quality": "hd"
}
```

Response:
```json
{
  "id": 42,
  "imageUrl": "https://storage.example.com/images/generated-42.png",
  "prompt": "Tropical beach sunset with palm trees",
  "createdAt": "2024-01-21T12:00:00Z"
}
```

#### Get Trending Topics
```http
GET /api/ai/trending-topics
```

Response:
```json
{
  "topics": [
    {
      "title": "Sustainable Travel 2024",
      "engagement": "High",
      "createdAt": "2024-01-21T08:00:00Z"
    }
  ]
}
```

## Error Responses

### Error Format
```json
{
  "message": "Error description",
  "code": "ERROR_CODE",
  "details": {}
}
```

### Common Status Codes
- `200 OK`: Successful request
- `201 Created`: Resource successfully created
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Rate Limiting

API requests are rate-limited to ensure fair usage:
- **Free Plan**: 100 requests/hour
- **Pro Plan**: 1000 requests/hour
- **Enterprise**: Custom limits

Rate limit headers included in responses:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 847
X-RateLimit-Reset: 1642780800
```

## Webhooks (Coming Soon)

Subscribe to real-time events:
- `template.created`
- `template.published`
- `purchase.completed`
- `analytics.milestone`

## SDK & Libraries (Coming Soon)

Official SDKs planned for:
- JavaScript/TypeScript
- Python
- PHP
- Ruby

## Support

For API support:
- Documentation updates: Check this file regularly
- API issues: Report via support channels
- Enterprise API: Contact for custom endpoints

---

Last Updated: January 2024
