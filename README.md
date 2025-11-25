# 🚗 Vehicle Fleet Management System

A modern, responsive single-page React application for managing and monitoring vehicle fleets. Built with React, Tailwind CSS, and featuring real-time data visualization, advanced filtering, and CSV export capabilities.

![Fleet Management Dashboard](https://img.shields.io/badge/React-18.3-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4) ![Vite](https://img.shields.io/badge/Vite-5.4-646CFF)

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

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone <your-repo-url>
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
│   │   └── mockApi.js             # Mock backend API
│   │
│   ├── data/                # Static data
│   │   └── vehiclesData.js        # Sample vehicle data
│   │
│   ├── utils/               # Helper functions
│   │   ├── exportCSV.js           # CSV export logic
│   │   └── dateFormatter.js       # Date formatting utilities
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
- ✅ Event Handling

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**

```bash
npm install -g vercel
```

2. **Login to Vercel**

```bash
vercel login
```

3. **Deploy**

```bash
vercel
```

4. **Deploy to Production**

```bash
vercel --prod
```

### Alternative: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel auto-detects Vite configuration
6. Click "Deploy"
7. Your app will be live in ~2 minutes!

### Deploy to Netlify

1. **Install Netlify CLI**

```bash
npm install -g netlify-cli
```

2. **Build the project**

```bash
npm run build
```

3. **Deploy**

```bash
netlify deploy --prod --dir=dist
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

## 🧪 Testing

While formal tests aren't included in this version, the application is built with testability in mind:

- **Separation of Concerns**: Logic in hooks, UI in components
- **Pure Functions**: Utility functions are easily testable
- **Mock API**: Can be easily swapped with test doubles

### Future Testing Strategy

```javascript
// Example test cases that could be added:
- ✅ Vehicle search functionality
- ✅ Status filter updates
- ✅ Pagination navigation
- ✅ CSV export generation
- ✅ Form validation
- ✅ Mock API responses
```

## 🔮 Future Enhancements

- [ ] Add TypeScript for type safety
- [ ] Implement unit tests with Vitest
- [ ] Add real-time updates with WebSocket
- [ ] Implement vehicle map view
- [ ] Add dark mode toggle
- [ ] Include vehicle analytics dashboard
- [ ] Add bulk operations
- [ ] Implement user authentication
- [ ] Add vehicle service history
- [ ] Create mobile app version

## 📝 License

This project is built as an assessment submission.

## 👤 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Vehicle data inspired by real fleet management systems
- UI design influenced by modern dashboard applications
- Built as part of technical assessment for [Company Name]

---

**Built with ❤️ using React and Tailwind CSS**
