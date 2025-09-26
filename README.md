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

### Development

- Frontend: `cd frontend && npm run dev`
- Backend: `cd backend && python manage.py runserver`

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