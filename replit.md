# WeMen Styles Barbershop Website

## Overview

This is a modern, premium barbershop website for WeMen Styles Barbershop located in Anaheim, California. The application is built as a full-stack web application featuring a React frontend with a sophisticated animated UI and an Express.js backend. The website showcases the barbershop's services, location, reviews, and portfolio with a masculine luxury aesthetic using primarily black, white, and gray color schemes with minimal blue accents (no purple/feminine colors).

## User Preferences

Preferred communication style: Simple, everyday language.
Color scheme preference: Masculine barbershop aesthetic - black, white, gray with minimal blue accents only. No purple, pink, or feminine colors.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Animations**: Framer Motion for sophisticated animations and transitions
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: Hot reload via Vite integration
- **API Structure**: RESTful API with routes prefixed under `/api`
- **Error Handling**: Centralized error middleware with proper HTTP status codes

### Database and ORM
- **Database**: PostgreSQL (configured for production)
- **ORM**: Drizzle ORM with TypeScript support
- **Migrations**: Drizzle Kit for schema migrations
- **Connection**: Neon Database serverless driver for cloud database connectivity
- **Schema**: Shared schema definitions between client and server

### Component Architecture
- **Design System**: Comprehensive UI component library with consistent styling
- **Layout**: Modular component structure with separate sections (Hero, About, Services, Reviews, Portfolio, Location, Footer)
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities
- **Animations**: Intersection Observer-based animations for scroll-triggered effects

### Development Tooling
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer
- **Development**: Replit-specific plugins for enhanced development experience

### Business Logic Features
- **Real-time Business Hours**: Dynamic open/closed status based on Pacific Time
- **Contact Integration**: Direct phone calling functionality
- **Location Services**: Google Maps integration for business location
- **Review Carousel**: Automated rotating customer testimonials
- **Portfolio Gallery**: Image showcase of barbershop work

## External Dependencies

### UI and Animation Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Framer Motion**: Production-ready motion library for React animations
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component

### Backend Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Express Session**: Session management with PostgreSQL store via connect-pg-simple

### Development Dependencies
- **Vite**: Next-generation frontend build tool
- **TypeScript**: Static type checking and enhanced developer experience
- **Tailwind CSS**: Utility-first CSS framework
- **Drizzle Kit**: Database migration and introspection tools

### Third-party Integrations
- **Google Maps**: Business location mapping and directions
- **Font Awesome**: Icon library for additional iconography
- **Google Fonts**: Inter font family for typography
- **Unsplash**: Stock photography for barbershop imagery