import React, { useState } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Avatar,
  IconButton,
  Collapse,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Dashboard,
  People,
  School,
  Assessment,
  Payment,
  Settings,
  ChevronLeft,
  ExpandLess,
  ExpandMore,
  Person,
  Class,
  Book,
  CalendarToday,
  Message,
  Analytics,
  Logout,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import VidyaHiveLogo from '../common/VidyaHiveLogo';

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  variant?: 'persistent' | 'temporary';
}

interface MenuItem {
  title: string;
  path: string;
  icon: React.ReactNode;
  children?: MenuItem[];
  permission?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onToggle, variant = 'persistent' }) => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, hasPermission } = useAuth();

  const handleItemClick = (path: string) => {
    navigate(path);
    if (isMobile) {
      onToggle();
    }
  };

  const handleExpandClick = (title: string) => {
    setExpandedItems(prev =>
      prev.includes(title)
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const isExpanded = (title: string) => expandedItems.includes(title);

  const getMenuItems = (): MenuItem[] => {
    const baseItems: MenuItem[] = [
      {
        title: 'Dashboard',
        path: '/dashboard',
        icon: <Dashboard />,
      },
    ];

    if (user?.role === UserRole.ADMIN) {
      return [
        ...baseItems,
        {
          title: 'User Management',
          path: '/users',
          icon: <People />,
          permission: 'manage_users',
          children: [
            { title: 'All Users', path: '/users', icon: <People /> },
            { title: 'Students', path: '/students', icon: <Person /> },
            { title: 'Teachers', path: '/teachers', icon: <School /> },
          ],
        },
        {
          title: 'School Management',
          path: '/school',
          icon: <School />,
          children: [
            { title: 'Classes', path: '/school/classes', icon: <Class /> },
            { title: 'Subjects', path: '/school/subjects', icon: <Book /> },
            { title: 'Schedule', path: '/school/schedule', icon: <CalendarToday /> },
          ],
        },
        {
          title: 'Analytics',
          path: '/analytics',
          icon: <Analytics />,
        },
        {
          title: 'System Settings',
          path: '/settings',
          icon: <Settings />,
        },
      ];
    }

    if (user?.role === UserRole.TEACHER) {
      return [
        ...baseItems,
        {
          title: 'Classes',
          path: '/classes',
          icon: <Class />,
        },
        {
          title: 'Attendance',
          path: '/attendance',
          icon: <Assessment />,
        },
        {
          title: 'Grades',
          path: '/grades',
          icon: <Assessment />,
        },
        {
          title: 'Students',
          path: '/students',
          icon: <People />,
        },
        {
          title: 'Assignments',
          path: '/assignments',
          icon: <Book />,
        },
      ];
    }

    if (user?.role === UserRole.PARENT) {
      return [
        ...baseItems,
        {
          title: 'Children',
          path: '/children',
          icon: <People />,
        },
        {
          title: 'Academic Progress',
          path: '/progress',
          icon: <Assessment />,
        },
        {
          title: 'Payments',
          path: '/payments',
          icon: <Payment />,
        },
        {
          title: 'Attendance',
          path: '/attendance',
          icon: <CalendarToday />,
        },
        {
          title: 'Communication',
          path: '/communication',
          icon: <Message />,
        },
      ];
    }

    if (user?.role === UserRole.STUDENT) {
      return [
        ...baseItems,
        {
          title: 'My Classes',
          path: '/classes',
          icon: <Class />,
        },
        {
          title: 'My Grades',
          path: '/grades',
          icon: <Assessment />,
        },
        {
          title: 'My Attendance',
          path: '/attendance',
          icon: <CalendarToday />,
        },
        {
          title: 'Assignments',
          path: '/assignments',
          icon: <Book />,
        },
        {
          title: 'Schedule',
          path: '/schedule',
          icon: <CalendarToday />,
        },
      ];
    }

    return baseItems;
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    if (item.permission && !hasPermission(item.permission)) {
      return null;
    }

    const isActive = location.pathname === item.path;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <Box key={item.title}>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => {
              if (hasChildren) {
                handleExpandClick(item.title);
              } else {
                handleItemClick(item.path);
              }
            }}
            sx={{
              pl: 2 + level * 2,
              backgroundColor: isActive ? '#fff' : 'transparent',
              color: isActive ? theme.palette.primary.main : 'inherit',
              '&:hover': {
                backgroundColor: isActive ? '#fff' : 'action.hover',
              },
              fontWeight: isActive ? 700 : 400,
            }}
          >
            <ListItemIcon
              sx={{
                color: isActive ? theme.palette.primary.main : 'inherit',
                minWidth: 40,
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.title}
              primaryTypographyProps={{
                fontWeight: isActive ? 700 : 400,
                color: isActive ? theme.palette.primary.main : 'inherit',
              }}
            />
            {hasChildren && (
              <IconButton size="small">
                {isExpanded(item.title) ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            )}
          </ListItemButton>
        </ListItem>

        {hasChildren && (
          <Collapse in={isExpanded(item.title)} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children?.map(child => renderMenuItem(child, level + 1))}
            </List>
          </Collapse>
        )}
      </Box>
    );
  };

  const menuItems = getMenuItems();

  return (
    <Drawer
      variant={variant}
      anchor="left"
      open={open}
      onClose={onToggle}
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          borderRight: '1px solid',
          borderColor: 'divider',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
          <VidyaHiveLogo 
            size="medium" 
            variant="full" 
            color="primary"
            sx={{ mr: 1 }}
          />
        </Box>
        <IconButton onClick={onToggle}>
          <ChevronLeft />
        </IconButton>
      </Box>

      <Divider />

      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{
              bgcolor: 'primary.main',
              width: 40,
              height: 40,
              mr: 2,
            }}
          >
            <Person />
          </Avatar>
          <Box>
            <Typography variant="subtitle2" fontWeight="bold">
              {user?.firstName ?? ''} {user?.lastName ?? ''}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {(user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '')}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider />

      <List sx={{ flexGrow: 1 }}>
        {menuItems.map(item => renderMenuItem(item))}
      </List>

      <Divider />

      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={logout}>
            <ListItemIcon>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar; 