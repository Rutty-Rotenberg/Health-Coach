פשוט לחיות טבעי – AI Development Instructions
1. Project Overview
Project name: Simply Live Naturally (פשוט לחיות טבעי).

Build a responsive Hebrew RTL web application for a personal health coach.

The application includes:

Public marketing website.

Coach management dashboard.

Secure personal area for clients.

The main purpose is to manage the entire coaching process, including clients, appointments, meeting documentation, personal programs, goals, tasks, progress tracking and private content.

Always follow the approved MVP specification.

2. Technology Stack
Use the following technologies:

React

TypeScript

Vite

Tailwind CSS

React Router

Supabase (Authentication, PostgreSQL Database and Storage)

React Hook Form

Zod

Do not introduce additional major frameworks or replace existing technologies without explicit approval.

Use the latest stable compatible versions when initializing the project.

3. Language and Direction
The entire application must be in Hebrew.

The default layout direction is RTL.

Set the document language to Hebrew.

Set the document direction to RTL.

Ensure forms, navigation, tables, buttons and icons are properly aligned for RTL.

Use clear and natural Hebrew labels.

Avoid unnecessary English text in the user interface.

4. Design System
The Stitch design files are the primary visual reference.

Follow the existing design system:

Primary green: #2E7D4F

Natural sage green, beige, mint and cream colors.

Heebo for regular text.

Frank Ruhl Libre for headings.

Rounded cards.

Soft shadows.

Generous spacing.

Clean and elegant layouts.

Nature-inspired visual language.

Important:

Maintain consistent styling across all pages.

Reuse colors, typography, spacing and components.

Do not redesign existing Stitch screens without approval.

Use the exported Stitch HTML, CSS and image assets as visual references.

Adapt the designs into reusable React components.

Do not simply embed exported HTML pages as separate static pages.

5. Architecture and Code Organization
Use a modular and maintainable project structure.

Recommended structure:

src/
assets/
components/
common/
layout/
forms/
ui/
pages/
public/
coach/
client/
features/
auth/
clients/
appointments/
meetings/
programs/
tasks/
content/
progress/
hooks/
services/
lib/
types/
utils/
styles/

Keep business logic separate from UI components.

Rules:

Use TypeScript throughout the application.

Avoid using any unless absolutely necessary.

Create reusable components.

Keep components focused and reasonably small.

Avoid duplicated code.

Use clear and meaningful naming.

Keep API and database operations inside service modules.

Define shared TypeScript interfaces and types.

Handle loading, error and empty states.

Add comments when they clarify non-obvious logic.

6. User Roles and Permissions
There are two authenticated roles:

Coach
The coach can:

Manage all clients.

View and update client profiles.

Fill in existing intake questionnaires.

Manage appointments.

Document meetings.

Create and update personal programs.

Manage goals and tasks.

View client progress.

Manage private content.

Client
A client can:

Access only their own personal area.

View their personal program.

View their goals and tasks.

Update task completion.

View their appointments.

View published content available to clients.

Security is essential.

Never rely only on frontend checks for authorization.

Implement database-level access restrictions using Supabase Row Level Security (RLS).

A client must never be able to access another client's personal information, questionnaire answers, meeting notes or programs.

Private coach notes must never be exposed to clients.

7. Business Rules
Clients
Every client has an individual profile and coaching history.

Intake Questionnaire
An existing questionnaire is used.

The coach fills it in together with the client.

It is completed during the first in-person meeting.

Do not create a questionnaire builder.

Questionnaire answers are private to the coach.

Appointments
Appointment types: in-person, Zoom and phone.

The first intake appointment must be in person.

Each appointment has a date, start time, duration and status.

Appointment statuses: scheduled, completed, cancelled and postponed.

Meeting Documentation
Each meeting has:

Objective.

Planned topics.

Actual activities performed.

Summary and conclusions.

Follow-up tasks.

Private coach notes.

Clearly separate client-visible information from internal notes.

Personal Programs
Each client has an individual program.

Programs contain stages.

Stages can contain goals and tasks.

The coach manages the program.

Clients can view their program and update task completion.

Content Library
Content categories:

Recipes.

Physical activity.

Lifestyle habits.

Tips and articles.

Content is available only to authenticated clients according to their permissions.

The public website must not expose the private content library.

8. Database Guidelines
Use Supabase PostgreSQL.

The initial data model should include:

profiles

clients

questionnaire_answers

programs

program_stages

goals

tasks

appointments

meeting_notes

content_items

contact_requests

Use appropriate relationships, foreign keys, timestamps and constraints.

Each client-related record must be associated with the correct client.

Use RLS policies for every table containing private information.

Do not store passwords directly in the database. Use Supabase Authentication.

Never expose Supabase service-role keys in frontend code.

Keep secret configuration in environment variables.

Provide an .env.example file without real secrets.

9. Development Workflow
Work incrementally.

Before implementing a feature:

Understand the relevant requirements.

Identify the affected pages, components and data models.

Explain the proposed implementation briefly.

Implement the feature.

Test its functionality.

Check RTL layout and responsive behavior.

Report which files were created or modified.

Do not implement the entire application in one step.

Do not make unrelated changes to existing functionality.

Do not delete files or rewrite large parts of the project without approval.

Do not claim that a feature is complete before testing it.

10. Implementation Order
Follow this development order:

Phase 1 – Project Foundation

Initialize the project.

Configure React, TypeScript and Tailwind.

Configure RTL and fonts.

Set up routing.

Create shared layout and UI components.

Connect Supabase.

Phase 2 – Authentication and Permissions

Login.

User roles.

Protected routes.

Database security and RLS.

Phase 3 – Client Management

Clients list.

Add and edit client.

Client profile.

Questionnaire answers.

Phase 4 – Appointments and Meetings

Calendar.

Appointment creation and editing.

Meeting documentation.

Meeting history.

Phase 5 – Personal Programs

Programs.

Stages.

Goals.

Tasks.

Phase 6 – Client Personal Area

Client dashboard.

Personal program.

Task updates.

Progress tracking.

Appointment viewing.

Phase 7 – Content Library

Coach content management.

Client content library.

Categories and search.

Phase 8 – Public Website

Home.

About.

Services.

Contact.

Login.

11. Quality and Testing
For every feature:

Check that the functionality works.

Validate user input.

Handle errors clearly.

Test permissions.

Verify that private information is protected.

Check desktop and mobile layouts.

Verify correct RTL behavior.

Do not use hardcoded sample data as a replacement for database functionality in completed features.

Sample data may be used during early UI development, but clearly separate it from production data.

12. Git Guidelines
Keep changes focused.

Use meaningful commit messages.

Do not commit .env or secret keys.

Do not commit unnecessary build files.

Do not overwrite existing project history.

Explain significant changes before committing.

13. Communication Rules for AI
The user is learning software development and prefers clear, step-by-step explanations in Hebrew.

When helping with development:

Explain what each step does.

Specify exactly which file should be created or modified.

Provide complete code when requested.

Explain where to paste the code.

Avoid unexplained technical terminology.

Do not skip important setup steps.

Wait for confirmation when a step requires a decision or external configuration.

Always prioritize clean architecture, security, maintainability and adherence to the approved MVP.

Main principle: Build a real, secure and maintainable application – not just a visual prototype.
