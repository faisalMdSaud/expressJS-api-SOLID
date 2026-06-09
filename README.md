# SOLID Express API — PostgreSQL (Prisma) + MongoDB (Mongoose)

## Architecture

```
SOLID Principle → Applied As
─────────────────────────────────────────────────────────────────
S — Single Responsibility  → Controller (HTTP), Service (logic), Repository (data)
O — Open/Closed            → Add new DB = new Repository class, zero changes to service
L — Liskov Substitution    → PrismaUserRepo and any future MongoUserRepo are interchangeable
I — Interface Segregation  → IRepository (5 CRUD) ← IUserRepository (user-specific methods)
D — Dependency Inversion   → Services receive repos via constructor, never import them directly
```

## Database Split

| Data Type         | Database    | Why                                  |
|-------------------|-------------|--------------------------------------|
| Users, Posts      | PostgreSQL  | Relational, transactions, integrity  |
| Activity logs     | MongoDB     | High-volume, flexible, append-only   |
| Notifications     | MongoDB     | Semi-structured, unread queries fast |

## Quick Start

```bash
npm install

# 1. Copy and fill in environment variables
cp .env.example .env

# 2. Run Prisma migrations (creates all SQL tables)
npm run prisma:migrate

# 3. Seed the database with an admin user
npm run prisma:seed

# 4. Start dev server
npm run dev
```

## Migration Workflow

```bash
# Create a new migration after editing schema.prisma
npm run prisma:migrate -- --name add_user_phone

# Apply migrations in production (no interactive prompt)
npm run prisma:deploy

# Open Prisma visual DB editor
npm run prisma:studio
```

## API Endpoints

### Auth
| Method | Endpoint                | Auth | Description     |
|--------|-------------------------|------|-----------------|
| POST   | /api/v1/auth/register   | ❌   | Register        |
| POST   | /api/v1/auth/login      | ❌   | Login           |

### Users
| Method | Endpoint                | Auth  | Role  | Description     |
|--------|-------------------------|-------|-------|-----------------|
| GET    | /api/v1/users           | ✅    | ADMIN | Get all users   |
| GET    | /api/v1/users/:id       | ✅    | Any   | Get user        |
| PUT    | /api/v1/users/:id       | ✅    | Any   | Update user     |
| DELETE | /api/v1/users/:id       | ✅    | ADMIN | Delete user     |

### Posts
| Method | Endpoint                | Auth  | Description      |
|--------|-------------------------|-------|------------------|
| GET    | /api/v1/posts           | ❌    | List posts       |
| GET    | /api/v1/posts/:id       | ❌    | Get post         |
| POST   | /api/v1/posts           | ✅    | Create post      |
| PUT    | /api/v1/posts/:id       | ✅    | Update post      |
| DELETE | /api/v1/posts/:id       | ✅    | Delete post      |

### Notifications (MongoDB)
| Method | Endpoint                          | Auth | Description      |
|--------|-----------------------------------|------|------------------|
| GET    | /api/v1/notifications             | ✅   | My notifications |
| GET    | /api/v1/notifications/unread/count| ✅   | Unread count     |
| PATCH  | /api/v1/notifications/:id/read    | ✅   | Mark read        |
| PATCH  | /api/v1/notifications/read-all    | ✅   | Mark all read    |

## Adding a New Feature (SOLID way)

1. Add schema to `prisma/schema.prisma`
2. Run `npm run prisma:migrate -- --name your_feature`
3. Create `src/interfaces/IProductRepository.js` (extends IRepository)
4. Create `src/repositories/sql/PrismaProductRepository.js`
5. Create `src/services/product.service.js` (constructor injection)
6. Create `src/controllers/product.controller.js`
7. Add route in `src/routes/factory.js`
8. Wire in `src/container.js`

Zero changes to any existing file.
