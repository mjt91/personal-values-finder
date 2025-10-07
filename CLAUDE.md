# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal Values Finder - A web application that guides users through a structured process to discover their core personal values. The app uses a multi-stage methodology based on psychological frameworks to help users identify and prioritize their top 5 values from a list of 57 common values.

## Development Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build locally
```

## Tech Stack

- **Frontend Framework**: React 19.2
- **Build Tool**: Vite 7.1
- **Styling**: Tailwind CSS 4.1
- **Language**: JavaScript (JSX)

## Architecture

### Application Flow

The app uses a **state machine pattern** with 5 distinct stages managed in [src/App.jsx](src/App.jsx):

1. **WELCOME** - Introduction and methodology explanation
2. **INITIAL_SELECTION** - Users select 15-20 values from 57 options
3. **RANKING** - Users order selected values by importance (drag-and-drop)
4. **REFLECTION** - Users answer 4 reflective questions about their top 10 values
5. **RESULTS** - Display top 5 core values with actionable insights

### Component Structure

**Main App** ([src/App.jsx](src/App.jsx))
- Manages global state: `stage`, `selectedValues`, `rankedValues`, `reflections`
- Handles stage transitions and data flow between components
- Single source of truth for user progress

**Stage Components** (all in [src/components/](src/components/))
- `Welcome.jsx` - Landing page with process overview
- `InitialSelection.jsx` - Multi-select interface for browsing values
- `Ranking.jsx` - Drag-and-drop ranking interface with up/down buttons
- `Reflection.jsx` - Multi-step form with progress tracking
- `Results.jsx` - Final display with download functionality

**Data** ([src/data/values.js](src/data/values.js))
- Array of 57 value objects: `{ id, name, description }`
- Source data derived from [core-values.txt](core-values.txt)

### Key Design Patterns

**Unidirectional Data Flow**
- Parent component (App) owns all state
- Child components receive data via props
- Child components communicate back via callback props (`onComplete`, `onStart`, etc.)

**Progressive Disclosure**
- Users see only one stage at a time
- Fixed bottom navigation bars provide context and next actions
- Progress indicators show completion status

**Drag and Drop Implementation** ([Ranking.jsx](src/components/Ranking.jsx))
- Uses native HTML5 drag-and-drop API
- Fallback buttons (↑/↓) for accessibility
- Real-time reordering with visual feedback

### State Management

No external state management library. State is managed through:
- `useState` hooks in individual components for local UI state
- Props drilling for passing data (acceptable given shallow component tree)
- Callback props for upward communication

### Styling Approach

**Tailwind Utility-First CSS**
- Custom color palette defined in [tailwind.config.js](tailwind.config.js) (primary blues)
- Gradient backgrounds and shadow effects for depth
- Responsive design with mobile-first breakpoints
- Hover states and transitions for interactivity

**Design Principles**
- Card-based layouts with rounded corners and shadows
- Generous whitespace and padding
- High contrast for readability
- Visual hierarchy through typography scale
- Color-coded priority (top value highlighted differently)

### Data Persistence

Currently **no persistence** - state resets on page reload. Consider adding:
- `localStorage` for saving progress
- URL state for sharing results
- Export/import functionality (partial - download implemented)

### Value Discovery Methodology

The 4-stage process is based on established psychological research:

1. **Broad Selection** - Intuitive first pass reduces decision fatigue
2. **Forced Ranking** - Requires trade-offs to reveal true priorities
3. **Contextual Validation** - Reflection questions test real-world application
4. **Final Distillation** - Top 5 are actionable and memorable
