# UI Design System - Comprehensive Documentation

## Overview
The MOIT Exam Genius application uses a comprehensive design system built on shadcn/ui components with TailwindCSS styling. The system emphasizes accessibility, mobile-first responsive design, and consistent visual hierarchy across the entire application.

## Design System Foundation

### Core Philosophy
- **Mobile-First**: Progressive enhancement from mobile to desktop
- **Accessibility**: WCAG 2.1 AA compliance with proper contrast ratios
- **Consistency**: Unified visual language across all components
- **Performance**: Optimized CSS and component architecture
- **Scalability**: Modular system supporting future growth

### Technology Stack
- **shadcn/ui**: Component library built on Radix UI primitives
- **TailwindCSS**: Utility-first CSS framework with custom design tokens
- **CSS Variables**: HSL-based color system for theme flexibility
- **Lucide React**: Comprehensive icon library with consistent styling
- **Class Variance Authority (CVA)**: Type-safe component variant system

## Color System

### Primary Color Palette
All colors are defined in HSL format for better manipulation and theming support.

#### Light Theme Colors
```css
:root {
  --background: 0 0% 100%;                    /* Pure white background */
  --foreground: 222.2 84% 4.9%;              /* Dark blue-gray text */
  --card: 0 0% 100%;                          /* White card backgrounds */
  --card-foreground: 222.2 84% 4.9%;         /* Dark text on cards */
  --primary: 222.2 47.4% 11.2%;              /* Dark blue primary */
  --primary-foreground: 210 40% 98%;         /* Light text on primary */
  --secondary: 210 40% 96.1%;                /* Light gray secondary */
  --secondary-foreground: 222.2 47.4% 11.2%; /* Dark text on secondary */
  --muted: 210 40% 96.1%;                    /* Muted background */
  --muted-foreground: 215.4 16.3% 46.9%;    /* Muted text */
  --accent: 210 40% 96.1%;                   /* Accent background */
  --accent-foreground: 222.2 47.4% 11.2%;   /* Accent text */
  --destructive: 0 84.2% 60.2%;              /* Red for errors/warnings */
  --destructive-foreground: 210 40% 98%;     /* Light text on destructive */
  --border: 214.3 31.8% 91.4%;              /* Border color */
  --input: 214.3 31.8% 91.4%;               /* Input border color */
  --ring: 222.2 84% 4.9%;                   /* Focus ring color */
}
```

#### Dark Theme Colors
```css
.dark {
  --background: 222.2 84% 4.9%;              /* Dark background */
  --foreground: 210 40% 98%;                 /* Light text */
  --card: 222.2 84% 4.9%;                    /* Dark card backgrounds */
  --card-foreground: 210 40% 98%;            /* Light text on cards */
  --primary: 210 40% 98%;                    /* Light primary in dark mode */
  --primary-foreground: 222.2 47.4% 11.2%;  /* Dark text on light primary */
  --secondary: 217.2 32.6% 17.5%;           /* Dark secondary */
  --secondary-foreground: 210 40% 98%;       /* Light text on secondary */
  --muted: 217.2 32.6% 17.5%;               /* Dark muted background */
  --muted-foreground: 215 20.2% 65.1%;      /* Muted text in dark mode */
  --destructive: 0 62.8% 30.6%;             /* Darker red for dark theme */
  --border: 217.2 32.6% 17.5%;              /* Dark border */
  --input: 217.2 32.6% 17.5%;               /* Dark input border */
  --ring: 212.7 26.8% 83.9%;                /* Light focus ring */
}
```

#### Sidebar Color System
```css
/* Light Theme Sidebar */
--sidebar-background: 0 0% 98%;             /* Off-white sidebar background */
--sidebar-foreground: 240 5.3% 26.1%;      /* Dark gray sidebar text */
--sidebar-primary: 240 5.9% 10%;           /* Very dark primary */
--sidebar-primary-foreground: 0 0% 98%;    /* Light text on sidebar primary */
--sidebar-accent: 240 4.8% 95.9%;          /* Light accent for hover states */
--sidebar-accent-foreground: 240 5.9% 10%; /* Dark text on sidebar accent */
--sidebar-border: 220 13% 91%;             /* Sidebar border color */
--sidebar-ring: 217.2 91.2% 59.8%;         /* Sidebar focus ring */

/* Dark Theme Sidebar */
--sidebar-background: 240 5.9% 10%;        /* Very dark sidebar background */
--sidebar-foreground: 240 4.8% 95.9%;      /* Light sidebar text */
--sidebar-primary: 224.3 76.3% 48%;        /* Blue primary in dark sidebar */
--sidebar-primary-foreground: 0 0% 100%;   /* White text on blue primary */
--sidebar-accent: 240 3.7% 15.9%;          /* Dark accent */
--sidebar-accent-foreground: 240 4.8% 95.9%; /* Light text on dark accent */
--sidebar-border: 240 3.7% 15.9%;          /* Dark sidebar border */
```

### Brand Colors & Gradients

#### Primary Brand Gradient
```css
/* Used for branding elements and key CTAs */
.brand-gradient {
  background: linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%);
  /* bg-gradient-to-br from-blue-500 to-purple-600 */
}
```

#### User Avatar Gradient
```css
/* Used for user profile elements */
.user-gradient {
  background: linear-gradient(135deg, #10B981 0%, #3B82F6 100%);
  /* bg-gradient-to-br from-green-400 to-blue-500 */
}
```

#### Feature-Specific Colors
```css
/* Upload Feature */
.upload-colors {
  background: #EFF6FF;      /* bg-blue-50 */
  border: #BFDBFE;          /* border-blue-200 */
  color: #2563EB;           /* text-blue-600 */
}

/* Practice Feature */
.practice-colors {
  background: #F0FDF4;      /* bg-green-50 */
  border: #BBF7D0;          /* border-green-200 */
  color: #16A34A;           /* text-green-600 */
}

/* Analytics Feature */
.analytics-colors {
  background: #FAF5FF;      /* bg-purple-50 */
  border: #E9D5FF;          /* border-purple-200 */
  color: #9333EA;           /* text-purple-600 */
}
```

### Status & Semantic Colors

#### Success States
```css
.success-colors {
  background: #10B981;      /* bg-green-500 */
  text: #065F46;            /* text-green-800 */
  light-bg: #D1FAE5;        /* bg-green-100 */
  border: #6EE7B7;          /* border-green-300 */
}
```

#### Warning States
```css
.warning-colors {
  background: #F59E0B;      /* bg-yellow-500 */
  text: #92400E;            /* text-yellow-800 */
  light-bg: #FEF3C7;        /* bg-yellow-100 */
  border: #FCD34D;          /* border-yellow-300 */
}
```

#### Error/Destructive States
```css
.error-colors {
  background: #EF4444;      /* bg-red-500 */
  text: #991B1B;            /* text-red-800 */
  light-bg: #FEE2E2;        /* bg-red-100 */
  border: #FECACA;          /* border-red-300 */
}
```

## Typography System

### Font Stack
```css
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
}
```

### Typography Scale

#### Heading Hierarchy
```css
/* H1 - Page Titles */
.text-3xl {
  font-size: 1.875rem;      /* 30px */
  line-height: 2.25rem;     /* 36px */
}

.sm\:text-3xl {
  font-size: 1.875rem;      /* 30px on sm+ screens */
}

/* H2 - Section Titles */
.text-2xl {
  font-size: 1.5rem;        /* 24px */
  line-height: 2rem;        /* 32px */
}

/* H3 - Subsection Titles */
.text-xl {
  font-size: 1.25rem;       /* 20px */
  line-height: 1.75rem;     /* 28px */
}

.sm\:text-xl {
  font-size: 1.25rem;       /* 20px on sm+ screens */
}

/* H4 - Card Titles */
.text-lg {
  font-size: 1.125rem;      /* 18px */
  line-height: 1.75rem;     /* 28px */
}

.sm\:text-lg {
  font-size: 1.125rem;      /* 18px on sm+ screens */
}

/* Body Text */
.text-base {
  font-size: 1rem;          /* 16px */
  line-height: 1.5rem;      /* 24px */
}

.sm\:text-base {
  font-size: 1rem;          /* 16px on sm+ screens */
}

/* Small Text */
.text-sm {
  font-size: 0.875rem;      /* 14px */
  line-height: 1.25rem;     /* 20px */
}

/* Extra Small Text */
.text-xs {
  font-size: 0.75rem;       /* 12px */
  line-height: 1rem;        /* 16px */
}
```

#### Font Weights
```css
.font-bold {
  font-weight: 700;
}

.font-semibold {
  font-weight: 600;
}

.font-medium {
  font-weight: 500;
}

.font-normal {
  font-weight: 400;
}
```

### Mobile Typography Considerations
```css
/* Prevents iOS zoom on input focus */
input, textarea, select {
  font-size: 16px;  /* Applied in mobile.css */
}

/* Responsive text scaling */
.text-responsive {
  font-size: clamp(0.875rem, 2.5vw, 1rem);
}
```

## Component System

### Button Component

#### Button Variants
```typescript
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
  }
)
```

#### Button Usage Examples
```tsx
{/* Primary button for main actions */}
<Button variant="default" size="default">
  Generate MCQs
</Button>

{/* Secondary button for supporting actions */}
<Button variant="outline" size="sm">
  Cancel
</Button>

{/* Ghost button for subtle actions */}
<Button variant="ghost" size="sm">
  <Upload className="w-4 h-4 mr-2" />
  Upload
</Button>

{/* Icon-only button */}
<Button variant="ghost" size="icon">
  <User className="w-4 h-4" />
</Button>
```

#### Mobile Button Considerations
```css
/* Mobile-specific button styling */
@media (max-width: 768px) {
  button, [role="button"] {
    min-height: 44px;        /* Minimum touch target */
    min-width: 44px;
  }
  
  .mobile-button-full {
    width: 100%;             /* Full width on mobile */
  }
}
```

### Card Component

#### Card Structure
```typescript
const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    />
  )
)

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  )
)

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "text-2xl font-semibold leading-none tracking-tight",
        className
      )}
      {...props}
    />
  )
)

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  )
)
```

#### Card Usage Patterns
```tsx
{/* Standard card with header and content */}
<Card>
  <CardHeader className="pb-3 sm:pb-4">
    <CardTitle className="text-lg sm:text-xl">Card Title</CardTitle>
    <CardDescription className="text-sm">Card description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Card content */}
  </CardContent>
</Card>

{/* Feature card with colored background */}
<Card className="bg-blue-50 border-blue-200 hover:shadow-lg transition-all duration-200 cursor-pointer border-2">
  <CardContent className="p-4 sm:p-6">
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="p-2 sm:p-3 rounded-lg bg-white/50">
        <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-base sm:text-lg mb-1">Upload Documents</h3>
        <p className="text-xs sm:text-sm text-muted-foreground">Any PDF, DOC, PPT, etc!</p>
      </div>
    </div>
  </CardContent>
</Card>
```

### Badge Component

#### Badge Variants
```typescript
const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
  }
)
```

#### Badge Usage Examples
```tsx
{/* Status badges */}
<Badge variant="default">Completed</Badge>
<Badge variant="secondary">In Progress</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="outline">Draft</Badge>

{/* Subject badges */}
<Badge variant="outline" className="text-xs self-start">
  Mathematics
</Badge>

{/* Priority badges */}
<Badge variant={priority === 'high' ? 'destructive' : priority === 'medium' ? 'default' : 'secondary'}>
  {priority}
</Badge>
```

## Icon System

### Lucide React Icons
The application uses Lucide React for consistent, lightweight SVG icons.

#### Core Navigation Icons
```tsx
import { 
  Brain,           // App logo/branding
  BarChart3,       // Dashboard/Analytics
  Upload,          // Upload functionality
  Play,            // Practice/Start
  User,            // Profile/User
  Settings,        // Settings/Configuration
  ArrowLeft,       // Back navigation
  Target,          // Practice/Goals
  TrendingUp,      // Analytics/Growth
  Clock,           // Time/Duration
  Award,           // Achievements
  BookOpen,        // Documents/Learning
  Zap,             // Premium/Power features
  Plus,            // Add/Create
  FolderPlus       // Add folder/group
} from 'lucide-react';
```

#### File & Content Icons
```tsx
import {
  FileText,        // Documents/Text files
  Video,           // Video content
  Download,        // Download actions
  CheckCircle,     // Success states
  AlertCircle,     // Error states
  Loader2,         // Loading states
  RefreshCw,       // Refresh actions
  Filter,          // Filter/Sort
  Calendar,        // Date/Time
  Activity         // Activity/Stats
} from 'lucide-react';
```

#### Icon Sizing Standards
```css
/* Icon sizes */
.w-3.h-3 { width: 12px; height: 12px; }  /* Extra small */
.w-4.h-4 { width: 16px; height: 16px; }  /* Small (most common) */
.w-5.h-5 { width: 20px; height: 20px; }  /* Medium */
.w-6.h-6 { width: 24px; height: 24px; }  /* Large */
.w-8.h-8 { width: 32px; height: 32px; }  /* Brand logo size */

/* Responsive icon sizing */
.w-4.h-4.sm\:w-5.sm\:h-5 {
  width: 16px; height: 16px;              /* Base size */
}
@media (min-width: 640px) {
  .w-4.h-4.sm\:w-5.sm\:h-5 {
    width: 20px; height: 20px;            /* Larger on sm+ screens */
  }
}
```

#### Icon Usage Patterns
```tsx
{/* Icon with text button */}
<Button variant="ghost" className="w-full justify-start gap-3">
  <Upload className="w-4 h-4" />
  Upload Documents
</Button>

{/* Icon-only button */}
<Button variant="ghost" size="icon">
  <User className="w-4 h-4" />
</Button>

{/* Icon in card header */}
<CardTitle className="flex items-center gap-2">
  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
  Document Upload
</CardTitle>

{/* Status icon with badge */}
<Badge variant="default" className="text-xs">
  <CheckCircle className="w-3 h-3 mr-1" />
  Completed
</Badge>
```

## Layout System

### Container & Spacing

#### Container Patterns
```css
/* Main container with sidebar offset */
.lg\:ml-64 {
  margin-left: 16rem;  /* 256px - sidebar width on lg+ screens */
}

/* Page content with mobile bottom navigation spacing */
.mobile-page-content {
  padding-bottom: 80px;  /* Space for bottom navigation on mobile */
}
```

#### Responsive Padding System
```css
/* Progressive padding scale */
.p-4.sm\:p-6.lg\:p-8 {
  padding: 1rem;                    /* 16px base */
}
@media (min-width: 640px) {
  .p-4.sm\:p-6.lg\:p-8 {
    padding: 1.5rem;                /* 24px on sm+ */
  }
}
@media (min-width: 1024px) {
  .p-4.sm\:p-6.lg\:p-8 {
    padding: 2rem;                  /* 32px on lg+ */
  }
}

/* Card content padding */
.p-3.sm\:p-4 {
  padding: 0.75rem;                 /* 12px base */
}
@media (min-width: 640px) {
  .p-3.sm\:p-4 {
    padding: 1rem;                  /* 16px on sm+ */
  }
}
```

### Grid System

#### Responsive Grid Patterns
```css
/* Feature cards grid */
.grid.grid-cols-1.sm\:grid-cols-2.lg\:grid-cols-3 {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));     /* Mobile: 1 column */
}
@media (min-width: 640px) {
  .grid.grid-cols-1.sm\:grid-cols-2.lg\:grid-cols-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));   /* Small: 2 columns */
  }
}
@media (min-width: 1024px) {
  .grid.grid-cols-1.sm\:grid-cols-2.lg\:grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));   /* Large: 3 columns */
  }
}

/* Stats grid */
.grid.grid-cols-2.lg\:grid-cols-4 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));     /* Mobile: 2 columns */
}
@media (min-width: 1024px) {
  .grid.grid-cols-2.lg\:grid-cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));   /* Large: 4 columns */
  }
}

/* Two-column layout */
.grid.grid-cols-1.xl\:grid-cols-2 {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));     /* Mobile: 1 column */
}
@media (min-width: 1280px) {
  .grid.grid-cols-1.xl\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));   /* XL: 2 columns */
  }
}
```

#### Gap System
```css
/* Responsive gaps */
.gap-3.sm\:gap-4.lg\:gap-6 {
  gap: 0.75rem;                      /* 12px base */
}
@media (min-width: 640px) {
  .gap-3.sm\:gap-4.lg\:gap-6 {
    gap: 1rem;                       /* 16px on sm+ */
  }
}
@media (min-width: 1024px) {
  .gap-3.sm\:gap-4.lg\:gap-6 {
    gap: 1.5rem;                     /* 24px on lg+ */
  }
}
```

## Border Radius System

### Radius Scale
```css
:root {
  --radius: 0.5rem;  /* 8px - base radius */
}

.rounded-lg {
  border-radius: var(--radius);      /* 8px */
}

.rounded-md {
  border-radius: calc(var(--radius) - 2px);  /* 6px */
}

.rounded-sm {
  border-radius: calc(var(--radius) - 4px);  /* 4px */
}

.rounded-full {
  border-radius: 9999px;            /* Fully rounded */
}
```

### Usage Patterns
```tsx
{/* Card containers */}
<div className="rounded-lg">
  {/* Standard card radius */}
</div>

{/* Buttons */}
<button className="rounded-md">
  {/* Slightly smaller radius for buttons */}
</button>

{/* Avatar/profile images */}
<div className="rounded-full">
  {/* Circular elements */}
</div>

{/* Brand logo containers */}
<div className="rounded-lg">
  {/* Brand elements use standard radius */}
</div>
```

## Shadow System

### Shadow Scale
```css
.shadow-sm {
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.shadow {
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
}

.shadow-lg {
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

/* Interactive shadow states */
.hover\:shadow-lg:hover {
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}
```

### Usage Examples
```tsx
{/* Card base shadow */}
<Card className="shadow-sm">
  {/* Default card styling */}
</Card>

{/* Interactive card with hover shadow */}
<Card className="shadow-sm hover:shadow-lg transition-all duration-200">
  {/* Cards that respond to hover */}
</Card>
```

## Animation & Transitions

### Transition Classes
```css
.transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.duration-200 {
  transition-duration: 200ms;
}
```

### Loading States
```css
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
```

### Usage Examples
```tsx
{/* Smooth color transitions */}
<Button className="transition-colors">
  Hover me
</Button>

{/* Loading spinner */}
<Loader2 className="w-4 h-4 animate-spin" />

{/* Interactive card */}
<Card className="hover:shadow-lg transition-all duration-200 cursor-pointer">
  Interactive content
</Card>
```

## Mobile-Specific Design Patterns

### Touch Targets
```css
/* Minimum touch target size */
@media (max-width: 768px) {
  button, [role="button"], .clickable {
    min-height: 44px;
    min-width: 44px;
  }
}
```

### Mobile Navigation
```css
/* Mobile bottom navigation */
.mobile-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid hsl(var(--border));
  padding: 1rem;
}

/* Mobile header */
.mobile-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: white;
  border-bottom: 1px solid hsl(var(--border));
  padding: 1rem;
}
```

### Mobile Typography
```css
/* Prevent iOS zoom on input focus */
input, textarea, select {
  font-size: 16px;
}

/* Mobile-optimized font sizes */
.mobile-text-responsive {
  font-size: clamp(0.875rem, 2.5vw, 1rem);
}
```

## Accessibility Features

### Focus Management
```css
.focus-visible\:outline-none:focus-visible {
  outline: 2px solid transparent;
  outline-offset: 2px;
}

.focus-visible\:ring-2:focus-visible {
  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
  box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);
}

.focus-visible\:ring-ring:focus-visible {
  --tw-ring-color: hsl(var(--ring));
}

.focus-visible\:ring-offset-2:focus-visible {
  --tw-ring-offset-width: 2px;
}
```

### Color Contrast
All color combinations meet WCAG 2.1 AA standards:
- Normal text: 4.5:1 contrast ratio minimum
- Large text: 3:1 contrast ratio minimum
- UI components: 3:1 contrast ratio minimum

### Screen Reader Support
```tsx
{/* Proper semantic HTML */}
<nav aria-label="Main navigation">
  <Button variant="ghost" aria-label="User profile">
    <User className="w-4 h-4" />
  </Button>
</nav>

{/* Descriptive labels */}
<Button aria-describedby="upload-description">
  Upload Documents
</Button>
<p id="upload-description" className="sr-only">
  Upload PDF, DOC, PPT, or other document formats
</p>
```

## Performance Considerations

### CSS Optimization
- **Utility-first**: TailwindCSS provides optimal CSS bundle size
- **Purging**: Unused styles automatically removed in production
- **CSS Variables**: Efficient color system with minimal overhead
- **Minimal JavaScript**: Components use minimal JavaScript for styling

### Component Performance
- **Tree Shaking**: Only imported icons are included in bundle
- **Lightweight Dependencies**: shadcn/ui built on minimal Radix primitives
- **No Runtime CSS**: All styles compiled at build time
- **Optimized Transitions**: Hardware-accelerated CSS transitions

## Usage Guidelines

### Do's
✅ Use semantic HTML elements for proper accessibility
✅ Follow the established color palette for consistency
✅ Use responsive design patterns for mobile-first development
✅ Implement proper focus states for keyboard navigation
✅ Use the established typography scale for hierarchy
✅ Follow component patterns for consistent UX

### Don'ts
❌ Don't create custom colors outside the design system
❌ Don't use hardcoded pixel values instead of design tokens
❌ Don't ignore mobile touch target requirements
❌ Don't skip focus states for interactive elements
❌ Don't use inconsistent spacing or sizing patterns
❌ Don't override component styles without considering the design system

## Future Enhancements

### Planned Additions
- **Dark Mode Toggle**: User preference system
- **High Contrast Mode**: Enhanced accessibility option
- **Custom Themes**: User customization capabilities
- **Animation Library**: Expanded motion design system
- **Component Variants**: Additional component options
- **Responsive Images**: Optimized image component system

This comprehensive documentation provides complete details about the UI design system, color palette, typography, components, and implementation patterns used throughout the MOIT Exam Genius application.
