# Movie Directory App

A client-side routed Movie Directory application built with **React** and **React Router v6**. Users can browse a list of film directors, view their movie collections, and add new directors and movies — all without full-page reloads.

![Movie Directory App Screenshot](./public/directors-directory-lab-screenshot.png)

## Features

- View a list of all directors
- Click into a director's page to see their bio and list of movies
- Add a new director, with automatic redirect to that director's new page
- Add a new movie under a specific director, with automatic redirect to the new movie's page
- View individual movie details (title, duration, genres)
- Graceful fallback pages for invalid director IDs, invalid movie IDs, and unmatched routes

## Tech Stack

- React 18
- React Router v6
- Vite
- json-server (mock REST API)
- Vitest + React Testing Library (test suite)

## Routing Structure

This app uses nested routing to reflect the relationship between directors and their movies:

| Path                                  | Component          | Notes                              |
| -------------------------------------- | ------------------- | ----------------------------------- |
| `/`                                    | `Home`               | Landing page                       |
| `/about`                               | `About`              | About page                         |
| `/directors`                           | `DirectorContainer` → `DirectorList` | List of all directors |
| `/directors/new`                       | `DirectorContainer` → `DirectorForm` | Add a new director    |
| `/directors/:id`                       | `DirectorContainer` → `DirectorCard` | A specific director's page |
| `/directors/:id/movies/new`            | `... → DirectorCard` → `MovieForm`   | Add a new movie for that director |
| `/directors/:id/movies/:movieId`       | `... → DirectorCard` → `MovieCard`   | A specific movie's details |
| `*`                                    | `ErrorPage`           | Catch-all for unmatched routes     |

Data is shared down through nested routes using React Router's `useOutletContext`, avoiding prop drilling. Navigation after form submissions is handled programmatically with `useNavigate`.

## Setup

1. Install dependencies:
```bash
   npm install
```
2. Start the mock API server:
```bash
   npm run server
```
3. In a separate terminal, start the development server:
```bash
   npm run dev
```
4. Open the app in your browser at the URL shown in the terminal (typically `http://localhost:5173`).

## Running Tests

```bash
npm run test
```

## Project Structure

```
src/
├── components/
│   ├── NavBar.jsx
│   └── NavBar.css
├── pages/
│   ├── About.jsx
│   ├── DirectorCard.jsx
│   ├── DirectorContainer.jsx
│   ├── DirectorForm.jsx
│   ├── DirectorList.jsx
│   ├── ErrorPage.jsx
│   ├── Home.jsx
│   ├── MovieCard.jsx
│   └── MovieForm.jsx
├── App.jsx
├── index.css
└── main.jsx
```