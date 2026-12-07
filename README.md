# React Practice Projects

This repository contains a collection of practical applications built with **React and JavaScript**, designed to strengthen fundamental React concepts and develop a deeper understanding of how React works in interactive applications.

Each project focuses on different concepts, ranging from state management and data manipulation to API integration, complex forms, side effects, and browser API interactions.

## 📚 Projects & Core Concepts

### 1. To Do List

An application for managing daily tasks, allowing users to add, edit, delete, and mark tasks as completed.

**Core Concepts:**
- `useState` – managing component state.
- Props & Callback Props – communication between components.
- Lifting State Up – centralizing state in a parent component.
- Immutability – updating data without directly mutating state.
- Array Methods – `map()`, `filter()`.
- Controlled Components – synchronizing input fields with React state.
- Conditional Rendering – displaying components based on conditions.
- `localStorage` – persisting data in the browser.
- CRUD Operations – Create, Read, Update, Delete.

### 2. Recipes – Pagination & Load More

An application for browsing recipes, featuring two different data-loading approaches: traditional pagination and progressive loading through a Load More button.

**Core Concepts:**
- Fetch API – communicating with external services.
- Async/Await & Promises – handling asynchronous operations.
- `useEffect` – synchronizing components with external data sources.
- `useCallback` – memoizing function references.
- `useMemo` – memoizing calculated values.
- `React.memo` – optimizing component rendering.
- React Router – navigation between pages.
- Route Loaders & `useLoaderData` – loading data for routes.
- URL Parameters – identifying resources through dynamic route parameters.
- Pagination – calculating pages using `limit` and `skip`.
- Search & Sorting – filtering and sorting data.

### 3. Quiz Application

An interactive quiz application featuring multiple-choice questions, a countdown timer, answer validation, and score calculation.

**Core Concepts:**
- State Management – managing answers, scores, and progress.
- Derived State – calculating values from existing state.
- State Transitions – managing different quiz stages.
- `useEffect` – synchronizing timers and application logic.
- `useCallback` – stabilizing function references.
- `setTimeout()` & `setInterval()` – handling timed operations.
- Cleanup Functions – clearing timers when effects are no longer active.
- Dynamic Rendering – displaying feedback based on user answers.
- Array Methods – `map()`, `filter()`, `includes()`.
- Randomization – shuffling answer options.

### 4. Photos Filter

An application for displaying and filtering photos fetched from an external API, organized by album.

**Core Concepts:**
- Fetch API – retrieving data from an external endpoint.
- `useEffect` – loading and synchronizing data.
- `Set` – removing duplicate values.
- Array Methods – `map()`, `filter()`.
- Nested Arrays – working with nested data structures.
- Spread Operator – copying and updating objects.
- Props – passing data and functions between components.
- Dynamic Filtering – filtering content based on user selection.
- Conditional Rendering – displaying filtered results.

### 5. Tic-Tac-Toe

An implementation of the classic Tic-Tac-Toe game, featuring alternating players, winner detection, draw detection, and game restart functionality.

**Core Concepts:**
- `useState` – managing the game board and current player.
- Derived State – calculating the winner and draw conditions.
- Immutability – updating the game board without directly mutating arrays.
- Array Methods – `map()`, `every()`.
- Pure Functions – calculating game results.
- Conditional Rendering – displaying different game states.
- Guard Clauses – preventing invalid moves.
- `useEffect` – triggering notifications when the game result changes.

### 6. Hangman

A Hangman game where users must guess a hidden word using either the virtual keyboard or their physical keyboard.

**Core Concepts:**
- `useState` – managing the secret word, guessed letters, and remaining attempts.
- `useEffect` – synchronizing events and notifications.
- Event Listeners – handling global keyboard events.
- Cleanup Functions – removing event listeners when components unmount.
- Array Methods – `includes()`, `every()`.
- Functional State Updates – safely updating state.
- Random Selection – selecting random words.
- Conditional Rendering – displaying different game states.
- Event Handling – managing user interactions.

### 7. Match Cards

A memory matching game where users must find identical card pairs, featuring progressive levels, a countdown timer, warnings, and saved progress.

**Core Concepts:**
- `useState` – managing game state and progress.
- `useRef` – accessing browser APIs without triggering re-renders.
- `useEffect` – managing timers and side effects.
- `useCallback` – managing function references.
- `localStorage` – saving and restoring progress.
- React Portals – rendering modals outside the main DOM hierarchy.
- Controlled Forms – managing form inputs.
- Form Validation – validating user input.
- Fullscreen API – managing fullscreen mode.
- Audio API – controlling audio playback.
- Array Methods – `map()`, `slice()`, `every()`.
- UUID – generating unique identifiers.

### 8. Clock Notifications

An application featuring an animated analog clock and a notification system based on user-scheduled activities.

**Core Concepts:**
- `useRef` – accessing DOM elements directly.
- `useEffect` – initializing the clock and managing side effects.
- `setInterval()` & `clearInterval()` – periodically updating the clock.
- Date API – manipulating and formatting date values.
- DOM Manipulation – updating CSS transforms for clock hands.
- Event Handling – managing user interactions.
- Controlled Forms – managing form data.
- Form Validation – validating input fields.
- Array Methods – `find()`, `map()`, `filter()`.
- React Portals – displaying modals.
- CRUD Operations – managing scheduled activities.

### 9. Car Configurator

A car configuration application built as a multi-step wizard, allowing users to select a brand, model, packages, and additional options while dynamically calculating the total price.

**Core Concepts:**
- Centralized State Management – managing the entire configuration in a parent component.
- Lifting State Up – synchronizing data between wizard steps.
- Derived State – calculating the selected model and total price.
- Dynamic Property Names – dynamically updating object properties.
- Array Methods – `map()`, `find()`, `filter()`, `reduce()`.
- Object Methods – `Object.entries()`.
- `Set` – extracting unique categories.
- Controlled Components – managing user selections.
- Conditional Rendering – displaying different wizard steps.
- Form Validation – validating required selections.
- Multi-Step Forms – navigation and validation across multiple steps.
- Component Composition – structuring applications with reusable components.

---

## 🧠 General React Concepts Covered

Throughout these projects, the following fundamental concepts are explored and practiced:

| Category | Concepts |
|---|---|
| State Management | `useState`, `useRef`, Derived State, Functional Updates |
| React Hooks | `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback` |
| Component Architecture | Props, Callback Props, Lifting State Up, Component Composition |
| Rendering | Conditional Rendering, Lists, Keys, Dynamic Classes |
| Data Manipulation | `map()`, `filter()`, `find()`, `reduce()`, `every()`, `includes()` |
| Side Effects | Fetch API, Timers, Event Listeners, Cleanup Functions |
| Forms | Controlled Components, Form Handling, Validation |
| Browser APIs | localStorage, Fullscreen API, Audio API, DOM API |
| Routing | React Router, Dynamic Routes, Loaders |
| Performance | React.memo, useMemo, useCallback |
| JavaScript | Promises, Async/Await, Spread Operator, Destructuring, Closures |

## 🎯 Repository Purpose

The purpose of this repository is to strengthen JavaScript and React knowledge through practical application development, with each project introducing a different set of concepts and implementation challenges.

These projects represent a progressive learning journey, starting with simple CRUD applications and moving towards more complex interactive applications involving state management, side effects, browser APIs, and advanced component structures.

**Technologies Used:** React, JavaScript (JSX), HTML, CSS, React Router, and various external APIs.
