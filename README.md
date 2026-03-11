# Fleet & Logistics Management API

A highly scalable, domain-driven RESTful API for managing logistics and fleet operations. Built with NestJS and TypeORM, it demonstrates advanced architectural patterns suitable for enterprise-grade applications.

## Key Features

- **Domain-Driven Design**: Strict separation of concerns across modules (Fleet, Drivers, Routes).
- **Type-Safe Database Interactivity**: Powered by TypeORM (PostgreSQL).
- **API Documentation**: Automated OpenAPI (Swagger) integration.
- **Validation & Transformation**: Built-in DTO validation using `class-validator`.

## Tech Stack

- NestJS (Node.js framework)
- TypeScript
- TypeORM
- PostgreSQL
- Swagger (OpenAPI)

## Getting Started

1. Clone the repository.
2. Install dependencies: `npm install`
3. Configure your `.env` with DB credentials.
4. Run migrations/sync: `npm run typeorm schema:sync`
5. Start the server: `npm run start:dev`

## Architecture

This project strictly adheres to SOLID principles and uses Dependency Injection heavily. It's structured around feature modules to ensure long-term maintainability.
