# Task Board - Mini Trello

A modern, minimalist task management application built with React + Vite, featuring drag-and-drop functionality and a beautiful pastel blue design system.

## Features

- **Three-column Kanban board** (Todo, In Progress, Done)
- **Drag & drop** tasks between columns and within columns
- **Task CRUD operations** (Create, Read, Update, Delete)
- **Advanced filtering** with search and priority filters
- **localStorage persistence** - your data survives browser refreshes
- **Responsive design** that works on mobile and desktop
- **Modern UI** with pastel blue/charcoal color scheme
- **Real-time feedback** with toast notifications

## Tech Stack

- **React 19** with modern hooks
- **Vite** for fast development and building
- **@dnd-kit** for smooth drag-and-drop interactions
- **Zustand** for state management
- **TypeScript** for type safety
- **CSS Variables** for consistent theming
- **date-fns** for date handling

## Design System

The app uses a carefully crafted design system:

- **Backgrounds**: Light blue-gray page with white shell
- **Surfaces**: Pastel blue task cards, light gray columns
- **Accents**: Elegant blue for primary actions
- **Typography**: System fonts (Inter/SF Pro) with proper hierarchy
- **Spacing**: Consistent 4px grid system
- **Animations**: Smooth 150-200ms transitions

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

- **Add tasks**: Click the "+" button in any column header
- **Edit tasks**: Click the edit icon on any task card
- **Move tasks**: Drag and drop between columns or reorder within columns
- **Search**: Use the search bar to find tasks by title, description, or tags
- **Filter**: Use priority chips to filter tasks (All, Low, Medium, High)
- **Persistence**: All changes are automatically saved to localStorage

## Project Structure

```
src/
├── components/     # React components
│   ├── Board.jsx   # Main board with drag context
│   ├── Column.jsx  # Individual columns
│   ├── TaskCard.jsx # Task display cards
│   ├── TaskModal.jsx # Create/edit modal
│   ├── TopBar.jsx  # Header with search/filters
│   ├── Shell.jsx   # App container
│   └── Toast.jsx   # Notification system
├── store/          # State management
│   ├── taskStore.ts # Main task store
│   └── toastStore.ts # Toast notifications
├── styles/         # Component-specific styles
└── utils/          # Utilities and types
    └── types.ts    # TypeScript interfaces
```

## Key Features Implementation

### Drag & Drop
- Uses @dnd-kit for accessible drag-and-drop
- Supports moving between columns and reordering within columns
- Visual feedback during dragging with scaling and shadows

### State Management
- Zustand store with localStorage persistence
- Reactive filtering and search
- Optimistic updates for smooth UX

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions

### Accessibility
- Proper ARIA labels and roles
- Keyboard navigation support
- Focus management in modals

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.
