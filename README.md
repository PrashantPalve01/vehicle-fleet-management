# 🚗 Vehicle Fleet Management System

A modern, responsive single-page React application for managing and monitoring vehicle fleets. Built with React, Tailwind CSS, and featuring real-time data visualization, advanced filtering, and CSV export capabilities.

![Fleet Management Dashboard](https://img.shields.io/badge/React-18.3-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4) ![Vite](https://img.shields.io/badge/Vite-5.4-646CFF) ![Tests](https://img.shields.io/badge/Tests-Passing-success)

## 🌐 Live Demo

**Live Application:** [https://vehicle-fleet-management.vercel.app/](https://vehicle-fleet-management.vercel.app/)

## ✨ Features

### Core Functionality

- 📊 **Paginated Vehicle List** - Browse vehicles with smooth pagination (10 items per page)
- 🔍 **Advanced Search** - Real-time search by vehicle name with debouncing
- 🎯 **Smart Filtering** - Filter vehicles by status (Online/Offline/All)
- 🔀 **Dynamic Sorting** - Sort by vehicle name or last seen date (ascending/descending)
- 📱 **Vehicle Details Panel** - View comprehensive telemetry and activity logs
- ✏️ **Edit Capability** - Update vehicle name and status with form validation
- 📥 **CSV Export** - Export filtered vehicle data with one click

### UI/UX Highlights

- 🎨 **Modern Design** - Beautiful gradient backgrounds and card-based layout
- ✨ **Smooth Animations** - Fade-in, slide-up, and hover effects throughout
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🔄 **Loading States** - Elegant skeleton loaders during data fetching
- 💾 **Real-time Feedback** - Success/error messages for all operations
- 🎭 **Empty States** - Helpful messages when no data is available

### Technical Features

- ⚡ **Mock API** - Simulated backend with realistic network delays
- 🎣 **Custom Hooks** - Clean separation of logic with `useVehicles` hook
- 🧩 **Component Architecture** - Modular, reusable components
- 🎯 **Smart State Management** - Efficient state handling without Redux
- 🔧 **Debounced Search** - Optimized search performance
- 📊 **Rich Telemetry Display** - Battery, speed, fuel, and temperature metrics
- 🧪 **Unit Tests** - Comprehensive test coverage with Vitest

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/PrashantPalve01/vehicle-fleet-management
cd vehicle-fleet-management
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm run dev
```

4. **Open in browser**

```
http://localhost:5173
```

## 📁 Project Structure

```
vehicle-fleet-management/
├── src/
│   ├── components/          # React components
│   │   ├── VehicleTable.jsx       # Main vehicle list
│   │   ├── VehicleFilters.jsx     # Search, filter, sort controls
│   │   ├── VehicleDetails.jsx     # Side panel with details
│   │   ├── EditVehicleModal.jsx   # Edit form modal
│   │   ├── Pagination.jsx         # Pagination controls
│   │   ├── ExportButton.jsx       # CSV export button
│   │   ├── StatusBadge.jsx        # Status indicator
│   │   └── LoadingSkeleton.jsx    # Loading placeholder
│   │
│   ├── hooks/               # Custom React hooks
│   │   └── useVehicles.js         # Main data & state hook
│   │
│   ├── services/            # API layer
│   │   ├── mockApi.js             # Mock backend API
│   │   └── __tests__/             # API tests
│   │       └── mockApi.test.js
│   │
│   ├── data/                # Static data
│   │   └── vehiclesData.js        # Sample vehicle data
│   │
│   ├── utils/               # Helper functions
│   │   ├── exportCSV.js           # CSV export logic
│   │   ├── dateFormatter.js       # Date formatting utilities
│   │   └── __tests__/             # Utility tests
│   │       └── exportCSV.test.js
│   │
│   ├── test/                # Test configuration
│   │   └── setup.js               # Test setup file
│   │
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
│
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
└── README.md                # This file
```

## 🎯 How to Use

### 1. Browse Vehicles

- View all vehicles in a beautiful card layout
- Each card shows: ID, name, status, model, location, battery, and speed
- Click "View Details" to see full information

### 2. Search & Filter

- **Search**: Type vehicle name in the search bar (debounced for performance)
- **Filter**: Select status from dropdown (All/Online/Offline)
- **Sort**: Click "Name" or "Recent" buttons to sort
  - Click again to toggle ascending/descending order
- Active filters are shown as removable chips

### 3. View Details

- Click any vehicle's "View Details" button
- Side panel slides in from the right showing:
  - Current location
  - Telemetry data (Speed, Battery, Fuel, Temperature)
  - Activity logs with timestamps
- Click the "X" or backdrop to close

### 4. Edit Vehicle

- Open vehicle details panel
- Click "Edit Vehicle" button
- Update vehicle name and/or status
- Form validation ensures data quality
- Changes save with loading feedback

### 5. Export Data

- Click "Export CSV" button in header
- Downloads CSV file with filtered vehicles
- Filename includes timestamp (e.g., `vehicles-export-2025-11-25.csv`)
- Includes all vehicle data and telemetry

### 6. Pagination

- Navigate through pages using Previous/Next buttons
- Jump to specific pages by clicking page numbers
- Shows current page, total pages, and total vehicles

## 🛠️ Technologies Used

### Core

- **React 18.3** - UI library
- **Vite 5.4** - Build tool & dev server
- **Tailwind CSS 3.4** - Utility-first CSS framework

### Testing

- **Vitest** - Fast unit test framework
- **React Testing Library** - Component testing utilities
- **jsdom** - DOM implementation for testing

### Key Concepts Demonstrated

- ✅ React Hooks (useState, useEffect, useCallback)
- ✅ Component Composition
- ✅ Custom Hooks
- ✅ Mock API with async operations
- ✅ Form Handling & Validation
- ✅ CSV Generation & Download
- ✅ Responsive Design
- ✅ Animation & Transitions
- ✅ State Management
- ✅ Unit Testing
- ✅ Event Handling

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Generate test coverage report
npm run test:coverage

# Run linting
npm run lint
```

## 🧪 Testing

The application includes comprehensive unit tests for critical functionality:

### Test Coverage

**API Layer Tests** (`src/services/__tests__/mockApi.test.js`)

- ✅ Paginated vehicle fetching
- ✅ Status filtering (online/offline)
- ✅ Search functionality
- ✅ Sorting by name and date
- ✅ Vehicle details retrieval
- ✅ Vehicle updates (name and status)
- ✅ Error handling for invalid IDs
- ✅ Export functionality

**Utility Tests** (`src/utils/__tests__/exportCSV.test.js`)

- ✅ CSV filename generation
- ✅ Date formatting in filenames
- ✅ Default parameter handling

### Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (auto-rerun on changes)
npm test -- --watch

# Run tests with coverage report
npm run test:coverage

# Run tests with UI (browser interface)
npm run test:ui
```

### Test Output Example

```
✓ src/services/__tests__/mockApi.test.js (15 tests)
✓ src/utils/__tests__/exportCSV.test.js (3 tests)

Test Files  2 passed (2)
Tests  18 passed (18)
```

## 📊 API Documentation

### Mock API Endpoints

The application uses a mock API (`src/services/mockApi.js`) that simulates a real backend:

#### `getVehicles(options)`

Fetch paginated vehicle list with filtering and sorting.

- **Parameters**: `{ page, limit, sortBy, sortOrder, status, search }`
- **Returns**: `{ success, data, pagination }`

#### `getVehicleById(id)`

Fetch single vehicle details.

- **Parameters**: `id` (string)
- **Returns**: `{ success, data }`

#### `updateVehicle(id, updates)`

Update vehicle name and/or status.

- **Parameters**: `id` (string), `updates` (object)
- **Returns**: `{ success, data, message }`

#### `getAllVehicles(options)`

Fetch all vehicles without pagination (for CSV export).

- **Parameters**: `{ status, search }`
- **Returns**: `{ success, data }`

## 🎨 Design Decisions

### Why Card Layout Instead of Table?

- More visual appeal and modern look
- Better responsiveness on mobile devices
- Easier to display rich information (icons, badges, progress bars)
- Superior user engagement

### Why Custom Hook?

- Separates business logic from UI components
- Makes components cleaner and easier to test
- Enables reusability across multiple components
- Simplifies state management without Redux

### Why Mock API?

- Demonstrates understanding of async operations
- Easy to replace with real API endpoints
- Simulates realistic network delays
- No backend setup required for demo

### Why Side Panel Instead of Routing?

- Maintains single-page application experience
- Users can quickly view details without losing context
- Modern UX pattern (used by Gmail, Slack, Linear)
- Faster interaction without page navigation
- Preserves scroll position and filter state

## 🚀 Performance Optimizations

The application implements several performance optimization techniques:

1. **Debounced Search** - Waits 300ms after user stops typing before triggering search
2. **useCallback Hook** - Memoizes functions to prevent unnecessary recreations
3. **Pagination** - Limits DOM to 10 items per page for fast rendering
4. **Conditional Rendering** - Components only mount when needed
5. **CSS Animations** - GPU-accelerated animations on separate thread
6. **Lazy Loading** - Vehicle details load only when panel opens
7. **Efficient State Updates** - Functional updates prevent unnecessary re-renders
8. **Staggered Animations** - Smooth visual effects without blocking render

## 🔮 Future Enhancements

- [ ] Add TypeScript for enhanced type safety
- [ ] Expand test coverage to components
- [ ] Add real-time updates with WebSocket
- [ ] Implement vehicle map view with GPS tracking
- [ ] Add dark mode toggle
- [ ] Include vehicle analytics dashboard
- [ ] Add bulk operations (multi-select, batch updates)
- [ ] Implement user authentication and role-based access
- [ ] Add vehicle service history and maintenance tracking
- [ ] Create mobile app version with React Native
