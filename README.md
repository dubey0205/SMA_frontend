# School Management System Frontend

A modern, responsive React-based frontend for a comprehensive School Management System built with TypeScript, Material-UI, and Recharts.

## Features

### 🎯 Landing Page
- **Modern Design**: Beautiful, responsive landing page showcasing platform features
- **Analytics Dashboard**: Interactive charts and statistics demonstrating platform capabilities
- **Call-to-Action**: Easy access to login and signup functionality
- **Testimonials**: User testimonials to build trust and credibility
- **Feature Showcase**: Comprehensive overview of platform capabilities

### 📱 Responsive Design
- **Mobile-First**: Optimized for all device sizes
- **Adaptive Layout**: Sidebar automatically adjusts for mobile devices
- **Touch-Friendly**: Optimized for touch interactions on mobile
- **Responsive Typography**: Font sizes scale appropriately across devices
- **Flexible Grid System**: Content adapts to different screen sizes

### 🎨 Modern UI/UX
- **Material Design**: Clean, modern interface following Material Design principles
- **Dark/Light Mode**: Toggle between dark and light themes
- **Smooth Animations**: Subtle animations and transitions for better user experience
- **Glass Morphism**: Modern glass-like effects for cards and components
- **Interactive Charts**: Real-time data visualization with Recharts

### 🔐 Authentication & Authorization
- **Role-Based Access**: Different dashboards for Admin, Teacher, Student, and Parent
- **Protected Routes**: Secure access to application features
- **User Management**: Comprehensive user administration tools

### 📊 Dashboard Features
- **Admin Dashboard**: School-wide analytics, user management, and system settings
- **Teacher Dashboard**: Class management, grade tracking, and student monitoring
- **Student Dashboard**: Personal academic progress and course information
- **Parent Dashboard**: Child progress tracking and communication tools

## Technology Stack

- **React 18** with TypeScript
- **Material-UI (MUI)** for UI components
- **React Router** for navigation
- **Recharts** for data visualization
- **React Hot Toast** for notifications
- **Vite** for build tooling

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SMA_frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── landing/          # Landing page components
│   ├── layout/           # Layout components (Header, Sidebar, Layout)
│   ├── dashboard/        # Dashboard components for different user roles
│   ├── auth/             # Authentication components
│   ├── users/            # User management components
│   ├── students/         # Student-related components
│   ├── teachers/         # Teacher-related components
│   ├── classes/          # Class management components
│   ├── attendance/       # Attendance tracking components
│   ├── grades/           # Grade management components
│   ├── assignments/      # Assignment management components
│   ├── analytics/        # Analytics and reporting components
│   ├── settings/         # Settings and configuration components
│   └── school/           # School management components
├── contexts/             # React contexts (Auth, etc.)
├── theme/                # Material-UI theme configuration
├── types/                # TypeScript type definitions
└── App.tsx               # Main application component
```

## Responsive Breakpoints

The application uses the following responsive breakpoints:

- **xs**: 0px - 599px (Mobile phones)
- **sm**: 600px - 899px (Tablets)
- **md**: 900px - 1199px (Small laptops)
- **lg**: 1200px - 1535px (Large laptops)
- **xl**: 1536px+ (Desktop monitors)

## Key Features

### Landing Page
- Hero section with compelling value proposition
- Feature showcase with interactive elements
- Analytics demonstration with real charts
- User testimonials and social proof
- Clear call-to-action buttons

### Responsive Navigation
- Collapsible sidebar for mobile devices
- Sticky header with responsive controls
- Mobile-optimized menu interactions
- Touch-friendly navigation elements

### Dashboard Responsiveness
- Adaptive card layouts
- Responsive chart containers
- Mobile-optimized tables
- Flexible grid systems

## Customization

### Theme Configuration
The application uses a custom Material-UI theme located in `src/theme/theme.ts`. You can customize:

- Color palette
- Typography settings
- Component styles
- Responsive breakpoints

### Adding New Components
1. Create your component in the appropriate directory
2. Follow the existing naming conventions
3. Use TypeScript for type safety
4. Implement responsive design patterns
5. Add to the routing configuration in `App.tsx`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly on different screen sizes
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
