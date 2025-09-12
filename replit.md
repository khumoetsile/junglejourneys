# Replit Configuration

## Overview

This is a full-stack web application for Jungle Journeys Mobile Safaris, a Botswana-based safari operator. The application features a marketing website with multiple pages showcasing safari packages, destinations, and company information, along with contact forms and enquiry management. The site emphasizes the company's unique selling point of EMT-led safaris for enhanced safety.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with multiple pages (Home, About, Safaris, Destinations, etc.)
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom safari-themed color palette (earth tones, greens, golds)
- **State Management**: React Query for server state and local React state for UI
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **API Structure**: RESTful endpoints for enquiries, newsletter subscriptions, and contact forms
- **Validation**: Zod schemas for request validation
- **Storage**: Currently using in-memory storage with interface designed for easy database migration
- **Error Handling**: Centralized error handling middleware with structured error responses

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (via Neon Database serverless)
- **Schema**: Defined tables for users, enquiries, and newsletter subscriptions
- **Migrations**: Drizzle migrations in `/migrations` directory

### Design System
- **Typography**: Inter font for body text, Playfair Display for headings
- **Color Scheme**: Custom safari-themed palette with earth tones
- **Components**: Comprehensive UI component library with consistent styling
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities

### Content Management
- **Static Content**: Centralized in `/client/src/data/content.ts`
- **Images**: External images via Unsplash with proper alt text and optimization
- **SEO**: Custom SEO component for meta tags and structured data

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **UI Framework**: Radix UI primitives, Shadcn/ui components
- **Styling**: Tailwind CSS, class-variance-authority for component variants
- **Forms**: React Hook Form, Hookform/resolvers for validation integration
- **Validation**: Zod for schema validation and type safety

### Database & Backend
- **Database**: Neon Database (@neondatabase/serverless) for PostgreSQL
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Date Handling**: date-fns for date manipulation

### Development Tools
- **Build Tools**: Vite for frontend bundling, esbuild for server bundling
- **TypeScript**: Full TypeScript support across frontend and backend
- **Linting**: TSConfig with strict mode enabled
- **Hot Reload**: Vite HMR with custom error overlay

### Replit-Specific Integrations
- **Replit Plugins**: Cartographer and dev banner for development environment
- **Runtime Error Handling**: Custom error modal plugin for development

### Third-Party Services
- **WhatsApp Integration**: Direct WhatsApp links for customer communication
- **Font Loading**: Google Fonts (Inter, Playfair Display) with preconnect optimization
- **Image Hosting**: Unsplash for high-quality safari and wildlife imagery

### Potential Future Integrations
- **Email Service**: For automated enquiry notifications and newsletter
- **Payment Processing**: For safari booking payments
- **CMS**: For dynamic content management
- **Analytics**: For visitor tracking and conversion optimization