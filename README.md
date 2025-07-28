# VidyaHive - School Management System

A comprehensive, modern school management system built with React, TypeScript, and Material-UI. Designed to streamline educational institution operations with role-based access control and real-time analytics.

## 🚀 Features

### 🔐 Authentication & Authorization
- **Role-based Access Control**: Admin, Teacher, Parent, Student roles
- **Protected Routes**: Secure navigation with loading states
- **Permission System**: Granular permissions for each role
- **Session Management**: Token-based authentication with refresh logic

### 📊 Dashboard System
- **Role-specific Dashboards**: Customized views for each user type
- **Real-time Analytics**: Charts and statistics using Recharts
- **Quick Actions**: Common tasks accessible from dashboard
- **Recent Activities**: Live feed of system activities

### 👥 User Management
- **Student Management**: Complete student profiles and records
- **Teacher Management**: Teacher assignments and qualifications
- **Parent Portal**: Access to children's academic information
- **Admin Controls**: Full system administration capabilities

### 📚 Academic Management
- **Class Management**: Create and manage classes
- **Attendance Tracking**: Daily attendance with multiple status options
- **Grade Management**: Comprehensive grading system
- **Assignment Management**: Create, assign, and grade assignments
- **Exam Management**: Schedule and track exam results

### 💰 Financial Management
- **Fee Management**: Multiple fee types and structures
- **Payment Tracking**: Payment history and status
- **Financial Reports**: Revenue and collection analytics

### 📈 Analytics & Reporting
- **Attendance Analytics**: Trends and patterns
- **Grade Distribution**: Performance analysis
- **Financial Reports**: Revenue and collection insights
- **Custom Reports**: Flexible reporting system

## 🏗️ Architecture Overview

### Technology Stack
- **Frontend**: React 19 + TypeScript + Vite
- **UI Framework**: Material-UI (MUI) v7 with custom theming
- **Routing**: React Router DOM v7
- **State Management**: React Context API
- **Forms**: React Hook Form + Yup validation
- **Charts**: Recharts for data visualization
- **Styling**: Custom CSS + MUI theme system

### Project Structure
```
src/
├── components/          # Feature-based component organization
│   ├── analytics/      # Analytics and reporting
│   ├── assignments/    # Assignment management
│   ├── attendance/     # Attendance tracking
│   ├── auth/          # Authentication components
│   ├── classes/       # Class management
│   ├── dashboard/     # Role-based dashboards
│   ├── grades/        # Grade management
│   ├── landing/       # Landing page
│   ├── layout/        # Layout components (Header, Sidebar)
│   ├── onboarding/    # User onboarding
│   ├── profile/       # Profile management
│   ├── school/        # School management
│   ├── settings/      # System settings
│   ├── students/      # Student management
│   ├── teachers/      # Teacher management
│   └── users/         # User management
├── contexts/          # React Context providers
├── hooks/            # Custom React hooks
├── services/         # API service layer
├── theme/            # MUI theme configuration
├── types/            # TypeScript type definitions
└── App.tsx          # Main application component
```

### Key Architectural Patterns

#### 1. **Component Architecture**
- **Feature-based Organization**: Components organized by business domain
- **Reusable Components**: Shared components for common UI patterns
- **Role-based Rendering**: Components adapt based on user permissions

#### 2. **State Management**
- **Context API**: Global state management for authentication and user data
- **Local State**: Component-specific state using React hooks
- **API State**: Custom hooks for API calls with loading and error states

#### 3. **Routing & Navigation**
- **Protected Routes**: Authentication-based route protection
- **Role-based Navigation**: Dynamic sidebar based on user role
- **Nested Routes**: Organized route structure for better UX

#### 4. **API Layer**
- **Service Pattern**: Organized API calls by domain
- **Error Handling**: Comprehensive error handling and user feedback
- **Type Safety**: Full TypeScript integration for API responses

## 🎨 Design System

### Theme Configuration
- **Light/Dark Mode**: Toggle between themes
- **Custom Color Palette**: Professional blue and grey color scheme
- **Responsive Design**: Mobile-first approach with breakpoints
- **Typography**: Inter font family with consistent sizing

### UI Components
- **Material-UI Integration**: Leveraging MUI components
- **Custom Styling**: Enhanced components with custom CSS
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: WCAG compliant with focus indicators

## 🔧 Setup & Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd SMA_frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_APP_NAME=VidyaHive
```

## 🚀 Usage

### Demo Accounts
The system includes demo accounts for testing:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@school.com | password |
| Teacher | teacher@school.com | password |
| Parent | parent@school.com | password |
| Student | student@school.com | password |

### Role Permissions

#### Admin
- Full system access
- User management
- School configuration
- Analytics and reports
- System settings

#### Teacher
- Class management
- Attendance tracking
- Grade management
- Assignment creation
- Student information access

#### Parent
- View child information
- Access grades and attendance
- Payment management
- Communication with teachers

#### Student
- View personal grades
- Check attendance
- Submit assignments
- View schedule

## 📱 Responsive Design

The application is fully responsive with:
- **Mobile-first approach**: Optimized for mobile devices
- **Tablet support**: Enhanced layouts for tablet screens
- **Desktop optimization**: Full-featured desktop experience
- **Touch-friendly**: Optimized for touch interactions

## 🔒 Security Features

- **Authentication**: Token-based authentication
- **Authorization**: Role-based access control
- **Input Validation**: Form validation with Yup
- **XSS Protection**: Sanitized user inputs
- **CSRF Protection**: Token-based CSRF protection

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run e2e tests
npm run test:e2e
```

## 📦 Build & Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Roadmap

### Phase 1 (Current)
- ✅ Core authentication system
- ✅ Role-based dashboards
- ✅ Basic CRUD operations
- ✅ Responsive design

### Phase 2 (Planned)
- 🔄 Real-time notifications
- 🔄 Advanced analytics
- 🔄 Mobile app
- 🔄 API integration

### Phase 3 (Future)
- 📋 AI-powered insights
- 📋 Advanced reporting
- 📋 Third-party integrations
- 📋 Multi-tenant support

---

**Built with ❤️ for educational institutions**
