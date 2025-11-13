# Palestinian Heritage Website

A full-stack web application celebrating Palestinian heritage, featuring interactive maps, cultural information, and blog content.

## Overview

This project showcases Palestinian cities, cultures, and traditions through an interactive web platform. Users can explore cities on a map, learn about cultural aspects, and read related blog posts.

## Tech Stack

- **Frontend**: React with Vite, TailwindCSS, Redux Toolkit, React Router, Leaflet.js
- **Backend**: Django with Django REST Framework, SQLite (development) / PostgreSQL (production)
- **Database**: SQLite for development, PostgreSQL for production
- **Deployment**: Docker, GitHub Actions

## Features

- Interactive map of Palestinian cities
- Detailed city information (population, history, culture)
- Cultural aspects with filtering
- Olive groves information
- Blog sections for cities and cultures
- About us page
- User authentication and profiles
- Role-based access control (Regular User, Admin, Moderator)
- Newsletter subscription
- Contact forms
- Search functionality
- Arabic content support

## Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn
- Git

### Quick Start (Local Development)

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd palestine
   ```

2. Backend setup:
   ```bash
   cd backend
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py runserver 8001
   ```

3. Frontend setup (in a new terminal):
   ```bash
   cd frontend
   npm install
   npm run dev -- --port 3001 --host 0.0.0.0
   ```

4. Access the application:
   - **Frontend**: http://localhost:3001
   - **Backend API**: http://localhost:8001
   - Django Admin: http://localhost:8001/admin/

### Docker Setup (Alternative)

1. Start all services with Docker Compose:
   ```bash
   docker-compose up --build
   ```

2. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Django Admin: http://localhost:8000/admin/

## Development

### Backend Development

```bash
cd backend
python manage.py runserver 8001
```

### Frontend Development

```bash
cd frontend
npm run dev -- --port 3001 --host 0.0.0.0
```

### API Testing

Test the API endpoints:
```bash
curl http://localhost:8001/api/content-blocks/?page=home
curl http://localhost:8001/api/blogs/
curl http://localhost:8001/api/categories/
```

## Testing

### Backend Testing

Run Django tests with coverage:
```bash
cd backend
python manage.py test heritage.tests
coverage run --source=heritage manage.py test heritage.tests
coverage report
```

### Frontend Testing

Run React tests:
```bash
cd frontend
npm test
```

## Security

This application implements comprehensive security measures:

- **Authentication**: JWT-based authentication with access/refresh tokens
- **Authorization**: Role-based access control (Regular User, Admin, Moderator)
- **Rate Limiting**: API endpoints protected with rate limits (5/min for registration, 10/min for auth)
- **Security Headers**: XSS protection, content type sniffing prevention, frame options, HSTS
- **CORS**: Configured for allowed origins
- **Input Validation**: Comprehensive validation on all forms and API endpoints

### Security Testing

For production deployment, perform:
- Automated security scanning with OWASP ZAP
- Code security analysis with Bandit
- Dependency vulnerability scanning
- Penetration testing

## API Documentation

The REST API provides endpoints for:
- Content blocks (pages, sections)
- Blogs and blog posts
- Categories and tags
- Cities and heritage sites
- User authentication
- Newsletter subscriptions
- Contact forms

## Project Structure

```
palestine/
├── frontend/              # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   ├── store/         # Redux store
│   │   └── utils/         # Utilities
│   ├── public/            # Static assets
│   └── package.json
├── backend/               # Django API
│   ├── heritage/          # Main app
│   │   ├── models.py      # Database models
│   │   ├── views.py       # API views
│   │   ├── serializers.py # DRF serializers
│   │   └── urls.py        # URL patterns
│   ├── manage.py          # Django management
│   └── requirements.txt   # Python dependencies
├── docker-compose.yml     # Docker configuration
├── AI_Report/            # Project documentation
│   ├── Full-Stack-PRD.md
│   ├── AI_Brief.md
│   ├── phase1.md - phase7.md
│   └── [other documentation files]
└── README.md             # This file
```

## Database Schema

The application uses the following main models:
- **UserProfile**: Extended user information
- **Blog**: Blog posts with categories and tags
- **Category**: Blog categories
- **Tag**: Blog tags
- **City**: Palestinian cities information
- **ContentBlock**: Dynamic page content
- **NewsletterSubscriber**: Newsletter subscriptions

## Content Management

The application supports:
- Dynamic content blocks for different pages
- Multi-language content (Arabic/English)
- Rich text editing with CKEditor
- Media gallery management
- Blog categorization and tagging

## Deployment

### Environment Variables

Required environment variables:
- `SECRET_KEY`: Django secret key
- `DEBUG`: Debug mode (True/False)
- `ALLOWED_HOSTS`: Allowed host domains
- `CORS_ALLOWED_ORIGINS`: CORS allowed origins
- `EMAIL_HOST_PASSWORD`: Email configuration

### Production Deployment

1. Set environment variables
2. Use PostgreSQL database
3. Configure static file serving
4. Set up SSL/TLS
5. Configure reverse proxy (nginx)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or contributions, please open an issue on GitHub.

## Documentation

For detailed implementation details, architecture decisions, and project phases, see the `AI_Report/` directory which contains:
- Technical briefs and implementation status
- Phase-by-phase development documentation
- Content workflow specifications
- Error logs and debugging information