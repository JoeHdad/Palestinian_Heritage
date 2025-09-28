# Palestinian Heritage Website

A full-stack web application celebrating Palestinian heritage, featuring interactive maps, cultural information, and blog content.

## Overview

This project showcases Palestinian cities, cultures, and traditions through an interactive web platform. Users can explore cities on a map, learn about cultural aspects, and read related blog posts.

## Tech Stack

- **Frontend**: React with Vite, TailwindCSS, Redux Toolkit, React Router, Leaflet.js
- **Backend**: Django with Django REST Framework, PostgreSQL
- **CMS**: Strapi (for blog management)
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

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/palestine-heritage.git
   cd palestine-heritage
   ```

2. Start the development environment:
   ```bash
   docker-compose up --build
   ```

3. Access the application:
    - Frontend: http://localhost:3000
    - Backend API: http://localhost:8000
    - Django Admin: http://localhost:8000/admin/
    - API Documentation: http://localhost:8000/swagger/
    - API Redoc: http://localhost:8000/redoc/

### Development

- Frontend: `cd frontend && npm run dev`
- Backend: `cd backend && python manage.py runserver`

## Testing

### Backend Testing

Run Django tests with coverage:
```bash
cd backend
python manage.py test --settings=palestine_heritage.settings
coverage run --source=heritage manage.py test heritage.tests --settings=palestine_heritage.settings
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

Interactive API documentation is available at:
- Swagger UI: http://localhost:8000/swagger/
- ReDoc: http://localhost:8000/redoc/

## Project Structure

```
palestine-heritage/
├── frontend/          # React application
├── backend/           # Django API
├── docker/            # Docker configurations
├── .github/           # CI/CD workflows
├── docker-compose.yml
├── README.md
└── Full-Stack-PRD.md  # Product requirements
```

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