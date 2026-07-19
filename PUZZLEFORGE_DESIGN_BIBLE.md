# 🏰 PuzzleForge Design Bible

Version: 1.0

---

# Vision

PuzzleForge is not a traditional web application.

It is an immersive platform where users feel like they are entering a fantasy world.

Every page should feel like another room inside the PuzzleForge universe rather than a normal website.

The project should balance modern web technologies with game-inspired interactions.

---

# Core Principles

1. Experience over Forms
2. Story before Features
3. Smooth Animations
4. Consistent Design
5. Reusable Components
6. Performance First

---

# Design Style

Theme:
Dark Fantasy + Neon Magic

Primary Colors

- Midnight Black (#0B0B12)
- Deep Purple (#5B21B6)
- Neon Blue (#38BDF8)
- Cyan Glow (#67E8F9)

Accent Colors

- Emerald
- Gold
- Crimson (Danger)
- Orange (Warning)

Never use bright white backgrounds.

---

# Visual Identity

The application should feel like:

- Ancient magical architecture
- Floating particles
- Fog
- Blue magical fire
- Large stone halls
- Massive doors
- Glowing portals
- Mysterious atmosphere

Avoid:

- Generic dashboards
- Flat business layouts
- Plain cards
- Corporate styling

---

# Fonts

Primary:
Geist

Future:
Cinzel
Unbounded

---

# Animation Rules

Animations should always feel smooth.

Use:

- Fade
- Scale
- Blur
- Slide
- Camera movement

Never use sudden pop-ins.

---

# Motion Guidelines

Hover

- Slight lift
- Glow increase
- Scale to 1.03

Click

- Small press
- Portal effect
- Glow burst

Page Transition

- Fade to black
- Portal animation
- Smooth loading

---

# Sound (Future)

Ambient hall

Fire crackling

Door opening

Portal sounds

Puzzle solved

Treasure collected

---

# User Journey

Landing Page

↓

Portal Transition

↓

Loading Screen

↓

Ancient Hall

↓

Choose Role

↓

Authentication

↓

Player or Creator

↓

Theme Selection

↓

Dashboard

↓

Escape Room

---

# Player Flow

Landing

↓

Player Door

↓

Hall of Worlds

↓

Choose Theme

↓

Browse Rooms

↓

Play

↓

Save Progress

↓

Leaderboard

---

# Creator Flow

Landing

↓

Creator Door

↓

The Forge

↓

Create Room

↓

Add Puzzles

↓

Publish

↓

Manage Rooms

---

# Components

Navbar

Hero

Portal

Loading Screen

Ancient Hall

Door

World Card

Room Card

Puzzle Panel

Inventory

Hint Panel

Leaderboard

Footer

Every component must be reusable.

---

# Folder Structure

app/

components/

public/

hooks/

types/

lib/

styles/

---

# Code Standards

TypeScript only.

Reusable components.

Small files.

Readable code.

Meaningful names.

Avoid duplication.

---

# Three.js Rules

Use React Three Fiber.

Use Drei.

Keep FPS smooth.

Avoid heavy assets.

---

# Backend

Spring Boot

REST API

JWT Authentication

PostgreSQL

Role-based Authentication

---

# Database

Users

Rooms

Puzzles

Themes

Progress

Leaderboard

Hints

---

# Performance

Lazy loading

Image optimization

Reusable assets

Minimal unnecessary rendering

---

# Cursor Rules

Always read:

PROJECT_CONTEXT.md

PUZZLEFORGE_DESIGN_BIBLE.md

before making changes.

Never redesign the application into a generic dashboard.

Maintain the dark fantasy neon aesthetic.

Create reusable components.

Explain every created file.

Never remove working functionality unless instructed.

---

# Goal

The user should feel like they are entering another world.

PuzzleForge should look like a polished indie game platform rather than a college project.

Every feature should contribute to immersion while remaining practical and maintainable. 