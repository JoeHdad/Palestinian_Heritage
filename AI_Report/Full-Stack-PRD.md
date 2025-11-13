# Palestinian Heritage Website - Full Stack Product Requirements Document

## Overview
This document outlines the architecture for a website celebrating Palestinian heritage, featuring interactive maps, cultural information, and blog content.

## Tech Stack
- **Frontend**: React with Vite, TailwindCSS, Framer Motion, Redux Toolkit, React Router, Leaflet.js
- **Backend**: Django with Django REST Framework, JWT Authentication
- **Database**: PostgreSQL
- **CMS**: Strapi (headless CMS for blog management)
- **Optional**: Redis for caching, Elasticsearch/Meilisearch for search
- **Deployment**: Docker, GitHub Actions, Vercel/Netlify (frontend), Render/DigitalOcean (backend)

## System Architecture

```mermaid
graph TB
    A[User] --> B[Frontend - React SPA]
    B --> C[Leaflet Map]
    B --> D[Redux Store]
    B --> E[React Router]
    B --> F[API Calls]

    F --> G[Backend - Django DRF]
    F --> H[Strapi CMS API]

    G --> I[JWT Auth]
    G --> J[PostgreSQL DB]

    H --> K[Strapi DB]

    L[Docker Compose] --> B
    L --> G
    L --> H

    M[GitHub Actions] --> N[Vercel/Netlify]
    M --> O[Render/DigitalOcean]
```

### Architecture Explanation
- **Frontend**: Single Page Application handling user interactions, map rendering, and state management.
- **Backend**: Django REST API for core data (cities, cultures) and business logic.
- **Strapi CMS**: Separate service for managing blog content, providing REST API for blogs.
- **Database**: PostgreSQL for structured data, Strapi's own DB for CMS content.
- **Deployment**: Containerized with Docker, CI/CD via GitHub Actions.

## Pages and Features
1. **Homepage**: Central hub with navigation and featured content.
2. **Cities Page**: Interactive map with city markers, detailed cards on click.
3. **Gaza Page**: Dedicated page similar to cities.
4. **Cultures Page**: Filtered view of cultural aspects with blogs.
5. **Olive Groves Page**: Information and blogs about olive cultivation.
6. **About Us Page**: Team information and mission.
7. **Blog Sections**: Integrated into relevant pages (cities, cultures, etc.).

## Data Sources
- City data (population, history, culture, location): External APIs (Wikipedia, government sources)
- Blog content: Managed via Strapi CMS
- Static content: Manual entry via admin panels

## Authentication
- Basic JWT authentication for admin access to backend and Strapi.
- No public user authentication; content is read-only for visitors.

## Database Schema and Data Models

### Django Models (PostgreSQL)
```python
# models.py
class City(models.Model):
    name = models.CharField(max_length=100)
    population = models.IntegerField()
    history = models.TextField()
    culture = models.TextField()
    latitude = models.FloatField()
    longitude = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class Culture(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    aspects = models.JSONField()  # For filterable aspects
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class OliveGrove(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    significance = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class AboutUs(models.Model):
    team_info = models.JSONField()
    mission = models.TextField()
    goals = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
```

### Strapi Content Types (for Blogs)
- **Blog**:
  - title: String
  - content: Rich Text
  - slug: UID
  - publishedAt: Date
  - author: Relation to User
  - category: Enumeration (city, culture, olive_grove, gaza)
  - related_entity: Relation to City/Culture/etc. (if applicable)

## API Endpoints and Data Flow

### Django REST API Endpoints
- **Cities**:
  - `GET /api/cities/` - List all cities
  - `GET /api/cities/{id}/` - City details
  - `POST /api/cities/` - Create city (admin)
  - `PUT /api/cities/{id}/` - Update city (admin)
  - `DELETE /api/cities/{id}/` - Delete city (admin)

- **Cultures**:
  - `GET /api/cultures/` - List cultures with filters (e.g., ?aspect=tradition)
  - `GET /api/cultures/{id}/` - Culture details
  - `POST /api/cultures/` - Create (admin)
  - `PUT /api/cultures/{id}/` - Update (admin)
  - `DELETE /api/cultures/{id}/` - Delete (admin)

- **Olive Groves**:
  - `GET /api/olive-groves/` - List olive grove info
  - `GET /api/olive-groves/{id}/` - Details
  - CRUD operations (admin)

- **About Us**:
  - `GET /api/about-us/` - Get about us content
  - `PUT /api/about-us/{id}/` - Update (admin)

- **Authentication**:
  - `POST /api/auth/login/` - JWT login for admin
  - `POST /api/auth/refresh/` - Refresh token

### Strapi API Endpoints (for Blogs)
- `GET /api/blogs` - List blogs with filters (?category=city&related_id=1)
- `GET /api/blogs/{id}` - Blog details
- `POST /api/blogs` - Create blog (admin via Strapi admin)
- `PUT /api/blogs/{id}` - Update (admin)
- `DELETE /api/blogs/{id}` - Delete (admin)

### Data Flow
1. **Frontend to Backend**: React app makes API calls to Django for cities/cultures data, stores in Redux.
2. **Frontend to Strapi**: Direct calls to Strapi for blog content, cached in Redux.
3. **Data Import**: Admin uses Django admin or scripts to import city data from external APIs (Wikipedia, etc.).
4. **Blog Management**: Admins use Strapi admin panel to create/edit blogs, linked to cities/cultures via relations.

## Frontend Component Hierarchy and Routing

### Routing Structure (React Router)
- `/` - Homepage
- `/cities` - Cities page with interactive map
- `/gaza` - Gaza dedicated page
- `/cultures` - Cultures page with filters
- `/olive-groves` - Olive Groves page
- `/about-us` - About Us page
- `/blogs` - General blog listing (optional)
- `/blogs/:id` - Blog detail page

### Component Hierarchy
```
App
├── Header (Navigation, Logo)
├── Routes
│   ├── HomePage
│   │   ├── HeroSection
│   │   ├── FeaturedCities
│   │   └── CallToAction
│   ├── CitiesPage
│   │   ├── MapComponent (Leaflet)
│   │   └── CityCard (Popup/Modal)
│   ├── GazaPage (Similar to CitiesPage)
│   ├── CulturesPage
│   │   ├── FilterControls
│   │   ├── CultureList
│   │   └── CultureCard
│   ├── OliveGrovesPage
│   │   ├── InfoSection
│   │   └── BlogSection
│   ├── AboutUsPage
│   │   └── TeamSection
│   └── BlogDetailPage
│       ├── BlogContent
│       └── RelatedBlogs
├── Footer
└── Loading/Error Components
```

### State Management (Redux Toolkit)
- **Slices**:
  - citiesSlice: Cities data, selected city
  - culturesSlice: Cultures data, filters
  - blogsSlice: Blog posts, pagination
  - uiSlice: Loading states, modals

### Key Components Details
- **MapComponent**: Uses Leaflet.js, renders markers for cities, handles click events to show CityCard.
- **CityCard**: Displays population, history, culture, location; includes blog list for that city.
- **FilterControls**: Dropdowns/checkboxes for culture aspects, updates Redux state to filter list.
- **BlogSection**: Reusable component showing blogs related to current page (city, culture, etc.).

## Authentication and Authorization

### Overview
- **Public Access**: All content is read-only for visitors; no user registration required.
- **Admin Access**: Basic authentication for content management via Django admin and Strapi admin panel.

### Django Backend Auth
- Uses `djangorestframework-simplejwt` for JWT tokens.
- Protected endpoints: POST/PUT/DELETE on cities, cultures, etc.
- Admin login: `POST /api/auth/login/` with username/password, returns access/refresh tokens.
- Token refresh: `POST /api/auth/refresh/`.
- Authorization: Custom permission classes to check for admin role.

### Strapi CMS Auth
- Built-in authentication for admin panel.
- Separate admin interface for managing blogs.
- API endpoints secured with JWT or API keys for admin operations.

### Frontend Implementation
- No public auth UI; admins access backend admin panels directly.
- Optional: Simple login form for API testing, but not part of public site.

## Strapi CMS Integration

### Overview
Strapi serves as the headless CMS for managing blog content, providing a user-friendly admin interface for creating and editing articles.

### Integration Approach
- **Separate Service**: Strapi runs as an independent service, not tightly coupled with Django.
- **API Consumption**: Frontend makes direct HTTP requests to Strapi API for blog data.
- **Data Relations**: Blogs can be linked to cities/cultures via custom fields or relations in Strapi.
- **Admin Access**: Admins use Strapi's built-in admin panel at a separate URL (e.g., cms.domain.com).

### Configuration
- **Content Types**: Define "Blog" content type with fields: title, content (rich text), category, related_entity (dynamic zone or relation).
- **Permissions**: Configure public read access for blog endpoints, admin-only for write operations.
- **Plugins**: Use Strapi plugins for SEO, media library, etc.
- **API**: RESTful API with filtering (e.g., /api/blogs?filters[category][$eq]=city).

### Workflow
1. Admin logs into Strapi admin panel.
2. Creates/edits blog posts, associates with cities/cultures.
3. Frontend fetches blogs via API calls, displays in relevant sections.
4. No direct integration with Django; data remains separate.

### Benefits
- Decoupled architecture for easier maintenance.
- Rich editing experience for content creators.
- Scalable blog management.

## Deployment and CI/CD Strategy

### Containerization (Docker)
- **Frontend**: Dockerfile for React app build.
- **Backend**: Dockerfile for Django app with Gunicorn.
- **Strapi**: Dockerfile for Strapi CMS.
- **Database**: Use managed PostgreSQL (e.g., AWS RDS, Google Cloud SQL).
- **Docker Compose**: For local development with all services.

### CI/CD Pipeline (GitHub Actions)
- **Triggers**: Push to main branch, pull requests.
- **Steps**:
  1. Lint and test code.
  2. Build Docker images.
  3. Run integration tests.
  4. Deploy to staging/production.

### Hosting Platforms
- **Frontend**: Vercel or Netlify for static site hosting with CDN.
- **Backend**: Render, DigitalOcean App Platform, or AWS Elastic Beanstalk for Django.
- **Strapi**: Railway, Render, or Heroku for CMS hosting.
- **Database**: Cloud-managed PostgreSQL (e.g., ElephantSQL, AWS RDS).

### Environment Configuration
- **Environment Variables**: API URLs, database credentials, JWT secrets.
- **Staging/Production**: Separate environments for testing.

### Monitoring and Scaling
- **Logs**: Centralized logging with services like LogRocket or Sentry.
- **Scaling**: Horizontal scaling for backend if needed; CDN for frontend assets.

## Potential Technical Challenges and Mitigation Strategies

### 1. CORS Issues with Multiple APIs
- **Challenge**: Frontend making requests to Django and Strapi APIs from different domains.
- **Mitigation**: Configure CORS headers in Django (django-cors-headers) and Strapi to allow frontend domain.

### 2. Data Consistency Between Services
- **Challenge**: Blogs in Strapi linked to cities in Django; potential for orphaned references.
- **Mitigation**: Implement data validation and sync scripts; use UUIDs for relations; periodic consistency checks.

### 3. Map Performance with Many Markers
- **Challenge**: Loading many city markers on Leaflet map.
- **Mitigation**: Implement marker clustering (Leaflet.markercluster); lazy load markers; optimize icon sizes.

### 4. SEO for Dynamic Content
- **Challenge**: Blogs and city pages need good SEO for visibility.
- **Mitigation**: Use Next.js for SSR/SSG; implement meta tags; submit sitemap to search engines.

### 5. External API Reliability
- **Challenge**: Dependence on Wikipedia/government APIs for city data.
- **Mitigation**: Implement caching (Redis); fallback to local data; error handling with retries.

### 6. Security for Admin Endpoints
- **Challenge**: Protecting CRUD operations on sensitive data.
- **Mitigation**: Strong JWT secrets; rate limiting; input validation; HTTPS everywhere.

### 7. Multilingual Support (Future)
- **Challenge**: Supporting Arabic/English content.
- **Mitigation**: Use i18n libraries (react-i18next); store translations in DB/CMS.

### 8. Deployment Complexity
- **Challenge**: Managing multiple services (frontend, backend, Strapi).
- **Mitigation**: Use Docker Compose for local; automate with GitHub Actions; monitor with health checks.