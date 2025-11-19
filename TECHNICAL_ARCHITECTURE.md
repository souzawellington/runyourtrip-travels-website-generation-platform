# Technical Architecture

## System Overview

RUN YOUR TRIP is built on a modern, scalable full-stack architecture designed for performance, maintainability, and extensibility. The system follows a monorepo structure with clear separation between frontend, backend, and shared code.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend Layer                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   React 18 + TypeScript + Vite                       │  │
│  │   ├─ Pages (Wouter Routing)                          │  │
│  │   ├─ Components (shadcn/ui)                          │  │
│  │   ├─ State (TanStack Query)                          │  │
│  │   └─ Styling (Tailwind CSS)                          │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTP/JSON
┌─────────────────────────────────────────────────────────────┐
│                         Backend Layer                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   Express.js Server + TypeScript                     │  │
│  │   ├─ Routes (RESTful API)                            │  │
│  │   ├─ Services (Business Logic)                       │  │
│  │   ├─ Storage (Database Abstraction)                  │  │
│  │   └─ Auth (Replit OpenID Connect)                    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕ SQL
┌─────────────────────────────────────────────────────────────┐
│                      Database Layer                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   PostgreSQL (Neon Serverless)                       │  │
│  │   ├─ Tables (Drizzle ORM Schema)                     │  │
│  │   ├─ Indexes (Query Optimization)                    │  │
│  │   └─ Migrations (Schema Management)                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕ API Calls
┌─────────────────────────────────────────────────────────────┐
│                     External Services                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   OpenAI API (AI Code Generation)                    │  │
│  │   Replit Auth (Authentication)                       │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend Technologies

#### Core Framework
- **React 18.3.1**: Modern UI library with Hooks and Concurrent features
- **TypeScript 5.6.3**: Type-safe JavaScript for better developer experience
- **Vite 5.4**: Fast build tool with hot module replacement

#### Routing & Navigation
- **Wouter 3.3**: Lightweight routing library (< 2KB)
  - Client-side routing
  - Hook-based API
  - TypeScript support

#### State Management
- **TanStack Query 5.60**: Server state management
  - Automatic caching
  - Background refetching
  - Optimistic updates
  - Request deduplication

#### UI Components
- **shadcn/ui**: Accessible, customizable components built on:
  - Radix UI primitives
  - Tailwind CSS styling
  - Full TypeScript support
- **Lucide React**: Icon library
- **Framer Motion 11.13**: Animation library
- **Recharts 2.15**: Chart library for analytics

#### Styling
- **Tailwind CSS 3.4/4.1**: Utility-first CSS framework
- **Tailwind Animate**: Animation utilities
- **class-variance-authority**: Component variants
- **clsx**: Conditional class names

#### Forms & Validation
- **React Hook Form 7.55**: Performant form management
- **Zod 3.24**: TypeScript-first schema validation
- **@hookform/resolvers**: Zod integration

### Backend Technologies

#### Server Framework
- **Express.js 4.21**: Fast, minimalist web framework
  - RESTful API design
  - Middleware architecture
  - Session management

#### TypeScript Tooling
- **tsx 4.19**: TypeScript execution
- **esbuild 0.25**: Fast JavaScript bundler

#### Database
- **PostgreSQL**: Relational database
- **@neondatabase/serverless 0.10**: Neon serverless driver
- **Drizzle ORM 0.39**: TypeScript ORM
  - Type-safe queries
  - Auto-generated types
  - Migration support
- **drizzle-zod 0.7**: Zod schema generation

#### Authentication
- **Replit Auth**: OpenID Connect authentication
- **express-session 1.18**: Session middleware
- **connect-pg-simple 10.0**: PostgreSQL session store
- **openid-client 6.6**: OpenID Connect client

#### External APIs
- **OpenAI SDK 5.8**: AI code generation
  - Chat completions
  - Image generation
  - Embeddings
  - Moderation

### Development Tools

#### Build & Bundling
- **Vite**: Frontend build tool
- **esbuild**: Backend bundler
- **TypeScript Compiler**: Type checking

#### Code Quality
- **TypeScript strict mode**: Enhanced type safety
- **ESLint**: Code linting (configured)
- **Prettier**: Code formatting (configured)

## Project Structure

```
/
├── client/                 # Frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   └── ...        # Feature components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities & helpers
│   │   ├── hooks/         # Custom React hooks
│   │   └── App.tsx        # Root component
│   └── index.html         # HTML entry point
│
├── server/                # Backend application
│   ├── routes.ts          # API route handlers
│   ├── storage.ts         # Database abstraction
│   ├── db.ts              # Database connection
│   ├── replitAuth.ts      # Authentication setup
│   ├── services/          # Business logic services
│   │   ├── openai.ts      # AI service
│   │   ├── openai-image.ts # Image generation
│   │   ├── social.ts      # Social trends
│   │   └── workspace.ts   # Workspace management
│   ├── vite.ts            # Vite integration
│   └── index.ts           # Server entry point
│
├── shared/                # Shared code
│   └── schema.ts          # Database schema & types
│
├── docs/                  # Documentation
│   ├── README.md
│   ├── FEATURES.md
│   ├── API_DOCUMENTATION.md
│   └── TECHNICAL_ARCHITECTURE.md
│
└── attached_assets/       # Static assets
    ├── images/
    └── generated_images/
```

## Database Schema

### Core Tables

#### users
- Primary authentication table
- Stores user profile information
- Linked to Replit Auth

#### categories
- Template categorization
- Unique name and slug
- Display ordering

#### templates
- Generated website templates
- Pricing and marketplace data
- Status tracking (draft → published)
- Performance metrics (views, sales, revenue)

#### projects
- Template generation projects
- Workflow state management
- AI prompt storage
- Error tracking

#### analytics
- Template performance metrics
- Time-series data
- Revenue tracking

#### analyticsEvents
- Granular event tracking
- Custom metadata
- Event type categorization

#### revenueMetrics
- Detailed revenue analytics
- Period-based metrics
- Template performance

#### userSessions
- Session analytics
- User engagement tracking
- Activity monitoring

#### workspaces
- Team collaboration
- Project organization
- Member management

#### workspaceMembers
- Team member roles
- Permission levels
- Activity tracking

#### workspaceInvitations
- Email invitations
- Token management
- Status tracking

### Indexes

Optimized queries with strategic indexes:
- `idx_templates_category_id`: Category filtering
- `idx_templates_price`: Price range queries
- `idx_templates_trending_score`: Trending templates
- `idx_templates_status`: Status filtering
- `idx_templates_user_id`: User templates
- `IDX_session_expire`: Session cleanup

## Data Flow

### Template Generation Flow

1. **User Input**: User submits description via frontend
2. **API Request**: POST to `/api/generate-template`
3. **Project Creation**: New project record in database
4. **AI Processing**: OpenAI API generates code
5. **Template Creation**: Template saved with generated code
6. **Status Update**: Project marked as completed
7. **Response**: Frontend receives template data
8. **Cache Update**: TanStack Query updates cache

### Authentication Flow

1. **OAuth Redirect**: User clicks "Login with Replit"
2. **Authorization**: Replit OAuth authorization
3. **Token Exchange**: Receive user tokens
4. **Session Creation**: Create PostgreSQL session
5. **Cookie Set**: Secure session cookie to browser
6. **Protected Access**: Session validated on requests

### Marketplace Purchase Flow

1. **Template Selection**: User views template details
2. **Purchase Request**: POST to `/api/marketplace/purchase`
3. **Transaction**: Process payment (future feature)
4. **Analytics Update**: Record sale, update revenue
5. **Download Access**: Provide template download
6. **Notification**: Seller notified of sale

## Security Architecture

### Authentication & Authorization
- OpenID Connect with Replit
- Session-based authentication
- PostgreSQL session storage
- Secure cookie configuration
- CSRF protection (configured)

### API Security
- Route-level authentication middleware
- User ownership validation
- Input validation with Zod schemas
- SQL injection prevention (ORM)
- XSS protection (React escaping)

### Data Security
- Environment variable for secrets
- No hardcoded credentials
- Secure session management
- HTTPS-only in production

## Performance Optimizations

### Frontend
- **Code Splitting**: Route-based splitting
- **Lazy Loading**: Component lazy loading
- **Image Optimization**: Optimized assets
- **Bundle Size**: Tree-shaking unused code
- **Caching**: TanStack Query caching

### Backend
- **Database Indexes**: Optimized queries
- **Connection Pooling**: Efficient connections
- **Response Compression**: Smaller payloads
- **Query Optimization**: Efficient SQL

### Database
- **Indexed Columns**: Fast lookups
- **Efficient Schema**: Normalized design
- **Query Planning**: Optimized execution
- **Serverless**: Auto-scaling with Neon

## Scalability Considerations

### Horizontal Scaling
- Stateless server design
- Session storage in database
- Ready for load balancing

### Vertical Scaling
- Efficient resource usage
- Optimized queries
- Caching strategies

### Database Scaling
- Neon serverless auto-scaling
- Connection pooling
- Read replicas (future)

## Deployment Architecture

### Development
- Replit development environment
- Hot module replacement
- Real-time updates

### Production (Planned)
- Build optimization
- Static asset serving
- CDN integration
- Environment-based configuration

## Monitoring & Observability

### Logging
- Server-side logging
- Error tracking
- Request logging

### Analytics
- Built-in analytics system
- Real-time metrics
- Performance tracking

### Health Checks
- Server status monitoring
- Database connectivity
- API availability

## Future Architecture Enhancements

### Planned Improvements
- **Microservices**: Service separation for scaling
- **Caching Layer**: Redis for session/data caching
- **Message Queue**: Background job processing
- **CDN**: Static asset delivery
- **WebSockets**: Real-time collaboration
- **Search Engine**: Elasticsearch for templates
- **File Storage**: S3-compatible object storage
- **CI/CD Pipeline**: Automated testing & deployment

---

**Architecture Version**: 1.0.0  
**Last Updated**: January 2024
