# SplitWise+ — Complete Project Specification

## Project Overview

SplitWise+ is a premium, real-time collaborative expense sharing web application designed to simplify how groups manage shared finances. It allows friends, roommates, classmates, travel groups, and small teams to create shared groups, record expenses, automatically split costs, settle balances, and communicate through an integrated real-time chat system.

This is **not** intended to be a simple CRUD university project. The objective is to build a production-quality, portfolio-worthy SaaS application that demonstrates modern software engineering practices, scalable backend architecture, real-time communication, and exceptional frontend craftsmanship.

The application should support multiple users simultaneously, with all members seeing updates instantly whenever expenses, settlements, messages, or group activities occur. The interface should feel polished, premium, and handcrafted rather than generated from templates.

---

# Project Vision

The vision of SplitWise+ is to create an expense-sharing platform that combines powerful collaboration features with an elegant user experience.

Most student projects focus solely on functionality, while many commercial applications sacrifice usability for aesthetics. SplitWise+ aims to balance both by combining clean software architecture, real-time synchronization, intuitive interactions, and a carefully designed premium interface.

Every screen, interaction, animation, and component should communicate quality, consistency, and attention to detail.

The finished application should resemble a commercial SaaS product rather than an academic assignment.

---

# Primary Objectives

The application should allow users to:

- Create an account securely.
- Log into the application using JWT authentication.
- Create multiple expense groups.
- Invite other users to groups.
- Join existing groups through invitations.
- Add, edit, and remove shared expenses.
- Automatically calculate balances.
- Record settlements.
- Track complete payment history.
- View spending analytics.
- Receive live notifications.
- Chat with group members in real time.
- Experience immediate synchronization without refreshing the page.

---

# Technology Stack

## Frontend

The frontend must be developed using:

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Radix UI
- Lucide Icons
- Motion
- TanStack Query
- React Router
- React Hook Form
- Zod
- Recharts
- liquid-glass-react

The frontend should follow a component-driven architecture with reusable UI components and maintain strict TypeScript typing throughout the project.

---

## Backend

The backend must use:

- Django
- Django REST Framework
- Django Channels
- JWT Authentication
- SQLite during development
- PostgreSQL for production deployment

The backend should follow a modular monolithic architecture with separate Django apps for each business domain.

---

## Communication

The application must use both REST APIs and WebSockets.

REST APIs should be responsible for:

- Authentication
- CRUD operations
- Analytics
- Profile management

WebSockets should be responsible for:

- Group chat
- Live notifications
- Live expense updates
- Settlement updates
- Member join/leave events
- Live dashboard synchronization

The application should never require users to manually refresh the page.

---

# Software Architecture

The project should follow a clean, modular architecture.

Backend applications should include:

- accounts
- groups
- expenses
- settlements
- chat
- notifications
- analytics
- common

Business logic should never be written directly inside views.

Use service classes to separate business logic from API controllers.

The project should demonstrate clean architecture principles, separation of concerns, reusable components, and maintainable code organization.

---

# Frontend Architecture

The frontend should follow a scalable structure using reusable components.

Suggested structure:

- pages
- layouts
- features
- components
- hooks
- services
- store
- types
- utils
- constants

Avoid duplicated logic.

Build reusable UI components whenever possible.

---

# Frontend Pages

## Public

- Landing Page
- Login
- Register
- Forgot Password
- Reset Password
- 404 Page

---

## Authenticated

- Dashboard
- My Groups
- Group Details
- Expense Details
- Add Expense
- Edit Expense
- Members
- Balances
- Settlements
- Analytics
- Group Chat
- Activity Feed
- Notifications
- Profile
- Settings
- About

---

# Dashboard

The dashboard should provide users with a clear overview of their financial activity.

Include widgets for:

- Total Groups
- Total Expenses
- Total Amount Paid
- Total Amount Owed
- Amount Others Owe
- Recent Expenses
- Recent Settlements
- Recent Activity
- Spending Charts
- Quick Actions

The dashboard should update automatically when data changes.

---

# Group Page

Every group should function as its own collaborative workspace.

Each group contains:

- Overview
- Expense List
- Member List
- Balance Summary
- Settlement History
- Analytics
- Real-time Chat

Navigation between sections should be smooth and animated.

---

# Chat System

Each expense group should have its own real-time chat room.

The chat should support:

- Instant messaging
- Live typing indicator
- Message timestamps
- Readable conversation layout
- Auto-scroll
- Glass message bubbles
- Message animations

The chat should also include automatic activity messages such as:

- User joined group
- Expense created
- Settlement completed
- Group created

These system messages should appear naturally within the conversation.

---

# Notification System

Users should receive live notifications whenever:

- A new expense is added
- A member joins
- Someone settles a payment
- They receive an invitation
- Someone sends a message

Notifications should appear immediately using WebSockets.

---

# Real-Time Events

Implement WebSocket events including:

- expense_created
- expense_updated
- expense_deleted
- settlement_created
- member_joined
- member_left
- chat_message
- notification_created

The frontend should subscribe to these events and update the interface automatically.

---

# Database

Primary entities include:

- User
- Group
- GroupMember
- Invitation
- Category
- Expense
- ExpenseParticipant
- Settlement
- Message
- Notification

Relationships should follow normalization principles.

Database integrity and consistency are priorities.

---

# Design Philosophy

This project intentionally avoids traditional dashboard aesthetics.

The interface must not resemble:

- Bootstrap
- Material Design
- Ant Design
- Generic Tailwind templates
- AI-generated dashboards

Instead, create an original premium design language.

The application should feel modern, calm, elegant, and handcrafted.

---

# Design Language

The visual identity should emphasize:

- Glassmorphism
- Frosted acrylic surfaces
- Floating layouts
- Layered transparency
- Soft reflections
- Subtle grain textures
- Organic rounded geometry
- Calm neutral colors
- Editorial typography
- Motion-rich interactions

The goal is to make the application feel closer to a premium desktop application than a traditional website.

---

# Glass System

The application should use **liquid-glass-react** extensively.

Glass components include:

- Sidebar
- Navigation Bar
- Cards
- Dialogs
- Popovers
- Menus
- Notification Center
- Chat Bubbles
- Command Palette
- Floating Panels

Glass should include:

- Background blur
- Transparent materials
- Soft highlights
- Subtle reflections
- Light borders

Avoid excessive visual effects.

The interface should remain clean and professional.

---

# Grain System

Introduce a very subtle monochromatic grain texture.

Grain should be applied to:

- Hero cards
- Featured cards
- Profile cards
- Avatars
- Dialogs
- Floating widgets

Normal content cards should remain visually quieter to preserve hierarchy.

---

# Color System

Avoid colorful gradients.

Prefer monochromatic surfaces.

Use neutral colors with carefully chosen accent colors.

Depth should come from:

- Blur
- Transparency
- Layering
- Grain
- Lighting

Not from gradients.

---

# Themes

Provide runtime theme switching.

Themes should change:

- Glass tint
- Surface opacity
- Accent color
- Background lighting
- Grain intensity

Suggested themes:

- Crystal
- Mist
- Slate
- Obsidian
- Arctic
- Aurora

These are material themes rather than simple color themes.

---

# Typography

Use:

- Geist
- Inter

Use JetBrains Mono for numbers.

Typography should be spacious and editorial.

---

# Icons

Use only:

- Lucide Icons
- Radix Icons

Never use emojis anywhere in the interface.

---

# Motion

Every interaction should feel smooth.

Animate:

- Page transitions
- Sidebar
- Navigation
- Cards
- Dialogs
- Buttons
- Charts
- Notifications
- Chat
- Loading states
- Route transitions

Animations should be subtle and purposeful.

---

# User Experience

The application should include:

- Command Palette (Ctrl/Cmd + K)
- Skeleton loading
- Beautiful empty states
- Smooth transitions
- Keyboard navigation
- Responsive layouts
- Accessible interactions

Every state should feel polished.

---

# Skills Demonstrated

The finished project should clearly demonstrate:

## Software Engineering

- Requirements Engineering
- System Architecture
- Modular Monolith Design
- Layered Architecture
- Clean Code
- SOLID Principles
- REST API Design
- WebSocket Architecture
- Authentication & Authorization
- Database Normalization
- Documentation
- Testing
- Maintainability

## Frontend

- Advanced React
- TypeScript
- Component-driven Architecture
- Design Systems
- Glassmorphism
- Responsive Design
- Accessibility
- Animation
- State Management
- Forms & Validation
- Real-time UI
- Data Visualization

## Backend

- Django
- Django REST Framework
- Django Channels
- JWT Authentication
- Service Layer Pattern
- Permissions
- ORM
- API Versioning
- Real-time Communication

---

# Coding Standards

The AI agent should produce production-quality code.

Requirements:

- Strict TypeScript
- Reusable components
- Clean architecture
- Modular code
- Meaningful naming
- Small focused components
- Accessibility-first implementation
- Performance optimization
- Consistent folder structure
- Proper comments only where necessary
- Avoid code duplication
- Follow best practices for React and Django

---

# Final Goal

The final application should not feel like a university assignment.

It should feel like a polished, premium, modern SaaS product that demonstrates professional software engineering, real-time collaboration, scalable architecture, and exceptional frontend craftsmanship.

Every page should be production-ready.

Every interaction should feel intentional.

Every component should be reusable.

Every animation should be meaningful.

The project should be suitable for a professional portfolio and capable of impressing recruiters, software engineers, and technical interviewers while remaining maintainable, scalable, and extensible.