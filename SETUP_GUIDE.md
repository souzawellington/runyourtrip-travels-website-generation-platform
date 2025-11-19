# Setup Guide

## Prerequisites

Before setting up the RUN YOUR TRIP platform, ensure you have the following:

### Required
- **Node.js**: Version 20.x or higher
- **PostgreSQL**: Version 14.x or higher (or Neon serverless account)
- **npm**: Version 9.x or higher (comes with Node.js)

### Recommended
- **Git**: For version control
- **VS Code**: Recommended IDE with extensions:
  - ESLint
  - Prettier
  - TypeScript and JavaScript Language Features

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/run-your-trip.git
cd run-your-trip
```

### 2. Install Dependencies

```bash
npm install
```

This will install all dependencies for both frontend and backend.

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

#### Required Environment Variables

```bash
# Database Configuration
DATABASE_URL=postgresql://user:password@host:port/database

# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key

# Replit Auth (if using Replit Auth)
REPLIT_CLUSTER=your-cluster
REPL_ID=your-repl-id
REPL_OWNER=your-username
```

#### Optional Environment Variables

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Session Configuration
SESSION_SECRET=your-random-secret-key

# Frontend Configuration
VITE_API_URL=http://localhost:5000
```

### 4. Database Setup

#### Option A: Using Neon (Recommended)

1. Create account at [Neon](https://neon.tech)
2. Create a new project
3. Copy connection string to `DATABASE_URL`

#### Option B: Local PostgreSQL

1. Install PostgreSQL locally
2. Create database:
```bash
createdb runyourtrip
```
3. Set connection string:
```bash
DATABASE_URL=postgresql://localhost:5432/runyourtrip
```

#### Push Database Schema

```bash
npm run db:push
```

This creates all required tables and indexes.

### 5. Seed Initial Data (Optional)

To populate the database with sample categories and templates:

```bash
npm run db:seed
```

## Development

### Start Development Server

```bash
npm run dev
```

This starts:
- **Frontend**: Vite dev server with HMR at `http://localhost:5000`
- **Backend**: Express server with hot reload at `http://localhost:5000/api`

Both frontend and backend run on the same port (5000) with Vite middleware.

### Development Features

- **Hot Module Replacement**: Frontend updates without page reload
- **TypeScript Compilation**: Real-time type checking
- **Auto Restart**: Backend restarts on file changes
- **Source Maps**: Easy debugging

### Type Checking

Run TypeScript type checking:

```bash
npm run check
```

## Building for Production

### 1. Build the Application

```bash
npm run build
```

This creates:
- `dist/client/`: Optimized frontend bundle
- `dist/`: Bundled backend server

### 2. Start Production Server

```bash
npm start
```

The server runs on port specified in `PORT` environment variable (default: 5000).

## Project Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run check` | TypeScript type checking |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed database with data |

## Configuration

### Vite Configuration

Frontend build configuration in `vite.config.ts`:
- Path aliases (`@/`, `@shared/`, `@assets/`)
- Plugin setup (React, Tailwind)
- Server proxy configuration
- Build optimizations

### TypeScript Configuration

Type checking configuration in `tsconfig.json`:
- Strict mode enabled
- Module resolution
- Path mappings
- Type definitions

### Drizzle Configuration

Database configuration in `drizzle.config.ts`:
- Connection setup
- Schema location
- Migration settings

## Database Management

### Create Migration

```bash
npx drizzle-kit generate
```

### Push Schema Changes

```bash
npm run db:push
```

### View Database

```bash
npx drizzle-kit studio
```

Opens database viewer at `https://local.drizzle.studio`

## Authentication Setup

### Replit Auth

If deploying on Replit, authentication is automatically configured using environment variables.

### Custom Auth

For custom deployments, implement your own authentication:

1. Update `server/replitAuth.ts`
2. Configure session storage
3. Update environment variables
4. Modify protected routes

## OpenAI API Setup

### Get API Key

1. Create account at [OpenAI](https://platform.openai.com)
2. Navigate to API Keys section
3. Create new secret key
4. Add to `.env` file

### Configure Usage

Edit `server/services/openai.ts` to customize:
- Model selection
- Temperature settings
- Max tokens
- System prompts

## Troubleshooting

### Port Already in Use

```bash
Error: listen EADDRINUSE: address already in use 0.0.0.0:5000
```

**Solution**: Kill process using port 5000 or change `PORT` in `.env`

```bash
# Linux/Mac
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Database Connection Failed

```bash
Error: connect ECONNREFUSED
```

**Solution**: 
- Verify `DATABASE_URL` is correct
- Check database is running
- Verify network connectivity
- Check firewall settings

### Build Errors

```bash
Error: Cannot find module
```

**Solution**:
```bash
# Clear dependencies and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

**Solution**:
```bash
# Regenerate types
npm run check

# Clear TypeScript cache
rm -rf node_modules/.cache
```

## IDE Setup

### VS Code

Recommended `settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

Recommended extensions:
- ESLint
- Prettier - Code formatter
- TypeScript Vue Plugin (Volar)
- Tailwind CSS IntelliSense
- Error Lens

## Testing

### Run Tests (Coming Soon)

```bash
npm test
```

### E2E Tests (Coming Soon)

```bash
npm run test:e2e
```

## Deployment

### Replit Deployment

1. Push code to Replit
2. Set environment variables
3. Run database migrations
4. Deploy using Replit's "Deploy" button

### Custom Server Deployment

1. Build application: `npm run build`
2. Upload `dist/` folder to server
3. Set environment variables
4. Install production dependencies: `npm install --production`
5. Start server: `npm start`
6. Use process manager (PM2, systemd)

### Environment Checklist

- [ ] `DATABASE_URL` configured
- [ ] `OPENAI_API_KEY` configured
- [ ] `SESSION_SECRET` set
- [ ] `NODE_ENV=production`
- [ ] Database schema pushed
- [ ] SSL/HTTPS configured
- [ ] CORS configured
- [ ] Rate limiting enabled

## Security Best Practices

### Production Checklist

- [ ] Use HTTPS only
- [ ] Set secure session cookies
- [ ] Enable CORS with whitelist
- [ ] Implement rate limiting
- [ ] Set strong `SESSION_SECRET`
- [ ] Keep dependencies updated
- [ ] Enable security headers
- [ ] Validate all inputs
- [ ] Sanitize user content
- [ ] Monitor logs for attacks

### Environment Variables

**Never commit** `.env` files to version control:

```bash
# Add to .gitignore
.env
.env.local
.env.production
```

## Monitoring

### Application Logs

```bash
# View logs in development
npm run dev

# View production logs
pm2 logs
```

### Database Monitoring

Use Neon dashboard or PostgreSQL monitoring tools:
- Query performance
- Connection pool usage
- Storage usage
- Error rates

## Support

### Documentation
- [Features Guide](./FEATURES.md)
- [API Documentation](./API_DOCUMENTATION.md)
- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)

### Common Issues
- Check GitHub issues
- Review error logs
- Verify environment variables
- Ensure dependencies are updated

### Getting Help
- Documentation: See docs folder
- Community: Join discussions
- Enterprise: Contact support team

---

**Setup Guide Version**: 1.0.0  
**Last Updated**: January 2024
