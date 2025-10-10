# User Registration System - JavaScript Mini Web App

A full-featured user registration system built with JavaScript, React, and Next.js that demonstrates form validation, local storage integration, and advanced data management capabilities.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Core Features Documentation](#core-features-documentation)
- [JavaScript Concepts Used](#javascript-concepts-used)
- [Code Architecture](#code-architecture)
- [API Reference](#api-reference)

---

## Features

### Form Management
- 5 input fields: Name, Email, Age, Phone, Address
- Real-time form validation
- Philippine mobile number format validation (09XX XXX XXXX)
- Age restriction (must be 18 or above)
- Email format validation using regex
- Number-only input for phone field
- Clear error messages with visual indicators

### Data Management
- Local storage integration for data persistence
- Real-time search across all fields
- Multi-criteria sorting (Name, Date, Age)
- Pagination (5 records per page)
- Edit existing entries
- Delete entries with confirmation
- Clear all data option
- Export data as JSON file

### User Experience
- Clean, modern interface
- Semantic color tokens for consistent theming
- Responsive design
- Visual feedback for all interactions
- Success and error states

---

## Technology Stack

- **Framework**: Next.js 15 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: React Hooks (useState, useEffect)
- **Data Storage**: Browser localStorage API
- **Form Handling**: Controlled components with validation

---

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/js-mini-web-app.git
cd js-mini-web-app
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install --legacy-peer-deps
\`\`\`

3. **Run the development server**
\`\`\`bash
npm run dev
\`\`\`

4. **Open in browser**
Navigate to `http://localhost:3000`

---

## Usage

### Adding a New User

1. Fill in all required fields:
   - **Name**: Full name (required)
   - **Email**: Valid email format (required)
   - **Age**: Must be 18 or above (required)
   - **Phone**: Philippine mobile format 09XX XXX XXXX (required)
   - **Address**: Full address (required)

2. Click "Register User" button
3. Data is automatically saved to local storage
4. Entry appears in the "Registered Entries" section

### Searching Records

- Type in the search box to filter records in real-time
- Search works across all fields: name, email, age, phone, address
- Results update instantly as you type

### Sorting Records

Use the sort dropdown to organize data by:
- **Name**: A-Z or Z-A
- **Date**: Newest First or Oldest First
- **Age**: Low to High or High to Low

### Editing an Entry

1. Click the "Edit" button on any entry
2. Form populates with existing data
3. Modify the fields as needed
4. Click "Update User" to save changes

### Deleting an Entry

1. Click the "Delete" button on any entry
2. Confirm the deletion in the dialog
3. Entry is removed from local storage

### Exporting Data

- Click "Export JSON" button
- Downloads a JSON file with all user data
- Filename includes timestamp: `user-data-YYYY-MM-DDTHH-MM-SS.json`

### Clearing All Data

1. Click "Clear All" button
2. Confirm the action
3. All entries are removed from local storage

---

## Project Structure

\`\`\`
js-mini-web-app/
├── app/
│   ├── page.tsx                 # Main page component with data management logic
│   ├── layout.tsx               # Root layout with metadata and fonts
│   └── globals.css              # Global styles and design tokens
├── components/
│   ├── form-section.tsx         # Registration form with validation
│   ├── data-table.tsx           # Data display with search, sort, pagination
│   └── ui/                      # Reusable UI components
│       ├── input.tsx            # Input field component
│       ├── button.tsx           # Button component
│       ├── card.tsx             # Card container component
│       └── ...                  # Other UI components
├── types/
│   └── index.ts                 # TypeScript type definitions
├── public/
│   └── presentation-guide.html  # Presentation documentation
└── README.md                    # This file
\`\`\`

---

## Core Features Documentation

### 1. Form Validation

**Location**: `components/form-section.tsx` (Lines 80-110)

**How it works**:
\`\`\`typescript
const validateForm = () => {
  const newErrors: FormErrors = {}
  
  // Email validation using JavaScript regex
  if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    newErrors.email = "Please enter a valid email address"
  }
  
  // Age validation using JavaScript comparison
  if (formData.age < 18) {
    newErrors.age = "You must be at least 18 years old"
  }
  
  // Philippine phone validation
  if (!formData.phone.match(/^(09|\+639)\d{9}$/)) {
    newErrors.phone = "Please enter a valid Philippine mobile number"
  }
  
  return newErrors
}
\`\`\`

**Key JavaScript Concepts**:
- Regular expressions (regex) for pattern matching
- Conditional statements for validation logic
- Object manipulation for error tracking

---

### 2. Local Storage Integration

**Location**: `app/page.tsx` (Lines 15-35)

**Saving Data**:
\`\`\`typescript
const handleSubmit = (data: UserData) => {
  const updatedEntries = [...entries, data]
  setEntries(updatedEntries)
  localStorage.setItem('userEntries', JSON.stringify(updatedEntries))
}
\`\`\`

**Loading Data**:
\`\`\`typescript
useEffect(() => {
  const stored = localStorage.getItem('userEntries')
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      setEntries(parsed)
    } catch (error) {
      console.error('Error parsing stored data:', error)
    }
  }
}, [])
\`\`\`

**Key JavaScript Concepts**:
- localStorage API for browser storage
- JSON.stringify() to convert objects to strings
- JSON.parse() to convert strings back to objects
- Spread operator (...) for array manipulation
- useEffect hook for side effects

---

### 3. Real-time Search

**Location**: `components/data-table.tsx` (Lines 50-60)

**How it works**:
\`\`\`typescript
const filteredEntries = entries.filter(entry =>
  entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  entry.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
  entry.age.toString().includes(searchQuery) ||
  entry.phone.includes(searchQuery) ||
  entry.address.toLowerCase().includes(searchQuery.toLowerCase())
)
\`\`\`

**Key JavaScript Concepts**:
- Array.filter() method for filtering data
- String methods: toLowerCase(), includes(), toString()
- Logical OR operator (||) for multiple conditions
- Case-insensitive string comparison

---

### 4. Sorting

**Location**: `components/data-table.tsx` (Lines 65-85)

**How it works**:
\`\`\`typescript
const sortedEntries = [...filteredEntries].sort((a, b) => {
  switch (sortBy) {
    case 'name-asc':
      return a.name.localeCompare(b.name)  // Alphabetical
    case 'age-asc':
      return a.age - b.age  // Numerical
    case 'date-desc':
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    default:
      return 0
  }
})
\`\`\`

**Key JavaScript Concepts**:
- Array.sort() method with custom comparator
- String.localeCompare() for alphabetical sorting
- Numerical subtraction for number sorting
- Date objects and getTime() for date sorting
- Switch statement for multiple sort options

---

### 5. Pagination

**Location**: `components/data-table.tsx` (Lines 90-100)

**How it works**:
\`\`\`typescript
const itemsPerPage = 5
const startIndex = (currentPage - 1) * itemsPerPage
const endIndex = startIndex + itemsPerPage
const paginatedEntries = sortedEntries.slice(startIndex, endIndex)

const totalPages = Math.ceil(sortedEntries.length / itemsPerPage)
\`\`\`

**Key JavaScript Concepts**:
- Array.slice() to extract array portions
- Math.ceil() for rounding up
- Arithmetic operations for index calculation

---

### 6. Edit & Delete Operations

**Location**: `app/page.tsx` (Lines 40-55)

**Edit Function**:
\`\`\`typescript
const handleEdit = (data: UserData) => {
  const updatedEntries = entries.map(entry =>
    entry.id === data.id ? data : entry
  )
  setEntries(updatedEntries)
  localStorage.setItem('userEntries', JSON.stringify(updatedEntries))
}
\`\`\`

**Delete Function**:
\`\`\`typescript
const handleDelete = (id: string) => {
  const updatedEntries = entries.filter(entry => entry.id !== id)
  setEntries(updatedEntries)
  localStorage.setItem('userEntries', JSON.stringify(updatedEntries))
}
\`\`\`

**Key JavaScript Concepts**:
- Array.map() for transforming arrays
- Array.filter() for removing items
- Ternary operator for conditional assignment
- Immediate localStorage synchronization

---

### 7. Export to JSON

**Location**: `components/data-table.tsx` (Lines 110-125)

**How it works**:
\`\`\`typescript
const handleExport = () => {
  const dataStr = JSON.stringify(entries, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `user-data-${new Date().toISOString()}.json`
  link.click()
  URL.revokeObjectURL(url)
}
\`\`\`

**Key JavaScript Concepts**:
- Blob API for creating file objects
- URL.createObjectURL() for generating download links
- DOM manipulation with createElement()
- Programmatic click events
- Date.toISOString() for timestamps

---

## JavaScript Concepts Used

### Core JavaScript
- Variables and data types
- Functions and arrow functions
- Objects and arrays
- Conditional statements (if/else, switch)
- Loops and iteration
- Regular expressions (regex)
- Error handling (try/catch)

### ES6+ Features
- Spread operator (...)
- Destructuring
- Template literals
- Arrow functions
- const/let declarations
- Default parameters

### Array Methods
- filter() - Filtering data
- map() - Transforming data
- sort() - Sorting data
- slice() - Pagination
- find() - Finding specific items
- includes() - Checking existence

### String Methods
- toLowerCase() - Case conversion
- includes() - Substring search
- match() - Regex matching
- toString() - Type conversion
- localeCompare() - String comparison

### Browser APIs
- localStorage - Data persistence
- Blob API - File creation
- URL API - Object URLs
- DOM API - Element manipulation

### React Hooks
- useState - State management
- useEffect - Side effects
- Event handlers - User interactions

---

## Code Architecture

### Component Hierarchy

\`\`\`
App (page.tsx)
├── FormSection (form-section.tsx)
│   ├── Card
│   ├── Input (x5)
│   └── Button
└── DataTable (data-table.tsx)
    ├── Search Input
    ├── Sort Select
    ├── Action Buttons
    ├── Data Cards (paginated)
    └── Pagination Controls
\`\`\`

### Data Flow

1. **User Input** → FormSection component
2. **Validation** → JavaScript validation functions
3. **Submit** → handleSubmit in page.tsx
4. **Storage** → localStorage.setItem()
5. **State Update** → setEntries()
6. **Re-render** → DataTable displays updated data

### State Management

All application state is managed using React's useState hook:
- `entries` - Array of all user entries
- `formData` - Current form input values
- `errors` - Form validation errors
- `searchQuery` - Search filter text
- `sortBy` - Current sort option
- `currentPage` - Pagination state
- `editingId` - ID of entry being edited

---

## API Reference

### UserData Type

\`\`\`typescript
interface UserData {
  id: string
  name: string
  email: string
  age: number
  phone: string
  address: string
  createdAt: string
}
\`\`\`

### FormData Type

\`\`\`typescript
interface FormData {
  name: string
  email: string
  age: number
  phone: string
  address: string
}
\`\`\`

### Component Props

**FormSection**:
\`\`\`typescript
interface FormSectionProps {
  onSubmit: (data: UserData) => void
  editingData?: UserData | null
  onCancelEdit?: () => void
}
\`\`\`

**DataTable**:
\`\`\`typescript
interface DataTableProps {
  entries: UserData[]
  onEdit: (data: UserData) => void
  onDelete: (id: string) => void
  onClearAll: () => void
}
\`\`\`

---

## Design System

### Color Tokens

Defined in `app/globals.css`:

\`\`\`css
@theme inline {
  --color-primary: oklch(0.55 0.25 250);
  --color-success: oklch(0.65 0.20 145);
  --color-error: oklch(0.60 0.25 25);
  --color-background: oklch(0.98 0.01 250);
  --color-foreground: oklch(0.15 0.02 250);
}
\`\`\`

### Typography

- **Headings**: System font stack
- **Body**: System font stack
- **Line Height**: 1.5 (relaxed)

---

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Requirements**:
- JavaScript enabled
- localStorage support
- Modern CSS support

---

## Performance Considerations

- Client-side rendering for instant interactions
- Local storage for zero-latency data access
- Pagination to handle large datasets
- Efficient array methods for data operations
- Minimal re-renders with React optimization

---

## Security Notes

- All data stored locally in browser
- No server-side storage or transmission
- Data persists only on user's device
- Clear browser data to remove all entries

---

## Future Enhancements

Potential features for expansion:
- Backend API integration
- User authentication
- Cloud data synchronization
- Advanced filtering options
- Data visualization charts
- CSV export option
- Print functionality
- Dark mode toggle

---

## Troubleshooting

### Dependencies won't install
\`\`\`bash
npm install --legacy-peer-deps
\`\`\`

### TypeScript errors in VS Code
1. Restart VS Code
2. Or press Ctrl+Shift+P → "TypeScript: Restart TS Server"

### Data not persisting
- Check if localStorage is enabled in browser
- Check browser console for errors
- Try clearing browser cache

### Port 3000 already in use
\`\`\`bash
npm run dev -- -p 3001
\`\`\`

---

## License

This project is created for educational purposes as part of a JavaScript programming assignment.

---

## Contributors

Group Members:
- [Add your names here]

---

## Acknowledgments

- Built with Next.js and React
- UI components from shadcn/ui
- Styled with Tailwind CSS
- Developed using v0.app

---

## Contact

For questions or support, please contact [your email or GitHub profile].

---

**Last Updated**: January 2025
