# School Management System Frontend

A modern, responsive school management system built with React.js, TypeScript, and Material-UI. This comprehensive system provides role-based access control for administrators, teachers, parents, and students with tailored interfaces and functionality.

## 🎨 Design Features

- **Professional Blue Color Palette**: Deep blue (#1e40af) with complementary light blue accents (#3b82f6, #60a5fa)
- **Modern UI/UX**: Clean, minimalist design with excellent usability
- **Responsive Design**: Mobile and tablet optimized with touch-friendly interfaces
- **Dark Mode Support**: Blue-tinted dark theme for reduced eye strain
- **Accessibility Compliant**: ARIA labels, keyboard navigation, and screen reader support

## 🚀 Key Features

### Role-Based Access Control
- **Administrators**: Executive dashboard with analytics, user management, school statistics
- **Teachers**: Class management, attendance tracking, grade entry, student progress monitoring
- **Parents**: Child information, academic performance charts, fee payment interfaces
- **Students**: Academic records, attendance summaries, assignment submissions

### Dashboard Features
- **Analytics Cards**: Real-time statistics with trend indicators
- **Interactive Charts**: Attendance trends, performance graphs, fee collection data
- **Quick Actions**: Role-specific action buttons for common tasks
- **Recent Activities**: Timeline of important events and updates

### Advanced Functionality
- **Collapsible Sidebar**: Sophisticated navigation with role-based menus
- **Real-time Notifications**: Toast notifications with read/unread status
- **Data Visualization**: Charts using Recharts library
- **Form Validation**: Comprehensive validation with error handling
- **Search & Filtering**: Advanced search capabilities with pagination

## 🛠️ Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **UI Library**: Material-UI (MUI) with custom theming
- **Charts**: Recharts for data visualization
- **Routing**: React Router DOM
- **Form Handling**: React Hook Form with Yup validation
- **Notifications**: React Hot Toast
- **Icons**: Material-UI Icons and Lucide React
- **Build Tool**: Vite

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SMA_frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔐 Demo Accounts

The system includes demo accounts for testing different user roles:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@school.com | password |
| Teacher | teacher@school.com | password |
| Parent | parent@school.com | password |
| Student | student@school.com | password |

## 🏗️ Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── LoginForm.tsx
│   ├── dashboard/
│   │   ├── AdminDashboard.tsx
│   │   ├── TeacherDashboard.tsx
│   │   ├── StudentDashboard.tsx
│   │   ├── ParentDashboard.tsx
│   │   └── Dashboard.tsx
│   └── layout/
│       ├── Layout.tsx
│       ├── Header.tsx
│       └── Sidebar.tsx
├── contexts/
│   └── AuthContext.tsx
├── theme/
│   └── theme.ts
├── types/
│   └── index.ts
├── App.tsx
└── main.tsx
```

## 🎯 Key Components

### Authentication System
- **LoginForm**: Elegant login interface with validation
- **AuthContext**: Role-based authentication and permissions
- **Protected Routes**: Secure access to dashboard features

### Dashboard Components
- **AdminDashboard**: Executive overview with analytics and management tools
- **TeacherDashboard**: Class management and student progress tracking
- **StudentDashboard**: Academic records and assignment tracking
- **ParentDashboard**: Child information and fee management

### Layout Components
- **Layout**: Main application wrapper with theme provider
- **Header**: Top navigation with notifications and user menu
- **Sidebar**: Collapsible navigation with role-based menus

## 🎨 Customization

### Theme Configuration
The system uses a custom Material-UI theme with:
- Primary blue color palette (#1e40af, #3b82f6, #60a5fa)
- Professional typography with Inter font
- Consistent spacing and border radius
- Dark mode support

### Adding New Features
1. Create new components in appropriate directories
2. Add TypeScript interfaces in `types/index.ts`
3. Update routing in `App.tsx`
4. Add navigation items in `Sidebar.tsx`

## 📱 Responsive Design

The system is fully responsive with:
- Mobile-first approach
- Touch-friendly interfaces
- Adaptive layouts for different screen sizes
- Optimized navigation for mobile devices

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Component-based architecture

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting provider

3. **Configure environment variables** if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Real-time Communication**: Chat and messaging features
- **Advanced Analytics**: More detailed reporting and insights
- **Mobile App**: Native mobile application
- **API Integration**: Backend API integration
- **Multi-language Support**: Internationalization
- **Advanced Security**: Two-factor authentication
- **File Management**: Document upload and management
- **Calendar Integration**: Google Calendar sync
- **Payment Gateway**: Online payment processing
- **Attendance Tracking**: QR code and biometric integration

---

**Built with ❤️ for modern education management**
