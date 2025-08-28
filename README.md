Todo App

A simple todo application built with React + TypeScript.
The app supports multiple users (mock), sorting, editing, and persisting todos in localStorage.

Features

➕ Add new todos (linked to a username).

✏️ Edit todo titles.

✅ Mark todos as completed.

❌ Delete todos.

🔼🔽 Move todos up and down the list (when sorting mode is None).

📅 Sort todos by date (ASC/DESC).

👤 Sort todos by username (ASC/DESC).

↔️ Switch between sorting and manual order.

💾 Persist todos in localStorage (state is restored on reload).

Architecture

TodoApp – top-level component, renders the form, navigation, and list.

TodoForm – handles input for adding and editing todos.

TodoNav – sorting controls.

TodoList – renders the todo collection.

TodoItem – represents a single todo, split into:

TodoItemView – read-only view.

TodoItemEdit – edit mode with inline form.

useTodos – custom hook with reducer (CRUD, move, persistence, sort state).

useUser – mock hook for a "logged-in" user.

useStorage - custom hook for interaction with localStorage

utils/ – helper functions for sorting, moving, creating todos, and formatting dates.

State Management

The reducer (in useTodos) manages CRUD operations, moving todos, and syncing with localStorage.

Sorting state (sortMode, sortDir) is kept separately from the todos, and sorting is applied when rendering.

When a todo is moved manually, the current sorted list is captured, and sorting switches to None to preserve manual order.

Todos are automatically saved and restored from localStorage.
