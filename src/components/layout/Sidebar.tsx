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
  LibraryBooks,
  Receipt,
  MenuBook,
  Quiz,
  NotificationsActive,
  Tune,
  HowToReg,
  Insights,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useAdminNav } from '../../contexts/AdminNavContext';
import { ADMIN_NAV_CATALOG } from '../../config/adminNav';
import { UserRole } from '../../types';
import { SIDEBAR_WIDTH, HEADER_HEIGHT } from '../../theme/theme';
import VidyaHiveLogo from '../common/VidyaHiveLogo';
import AdminNavManager from './AdminNavManager';

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  variant?: 'persistent' | 'temporary';
}

interface NavItem {
  title: string;
  path: string;
  icon: React.ReactNode;
  children?: NavItem[];
  permission?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onToggle, variant = 'persistent' }) => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [navManagerOpen, setNavManagerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, hasPermission } = useAuth();
  const { enabledIds } = useAdminNav();

  const handleItemClick = (path: string) => {
    navigate(path);
    if (isMobile) onToggle();
  };

  const handleExpandClick = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const isExpanded = (title: string) => expandedItems.includes(title);

  const getMenuItems = (): NavItem[] => {
    const baseItems: NavItem[] = [{ title: 'Dashboard', path: '/dashboard', icon: <Dashboard /> }];

    if (user?.role === UserRole.ADMIN) {
      // Admin sees Dashboard + only the tabs they've enabled (customizable).
      const enabled = ADMIN_NAV_CATALOG.filter((entry) => enabledIds.includes(entry.id));
      return [...baseItems, ...enabled];
    }

    if (user?.role === UserRole.PRINCIPAL) {
      return [
        ...baseItems,
        { title: 'Admission', path: '/admission', icon: <HowToReg /> },
        { title: 'Student Development', path: '/development', icon: <Insights /> },
        { title: 'Fees', path: '/fees', icon: <Receipt /> },
        { title: 'Analytics', path: '/analytics', icon: <Analytics /> },
        { title: 'Students', path: '/students', icon: <Person /> },
        { title: 'Teachers', path: '/teachers', icon: <School /> },
        { title: 'Question Papers', path: '/pyq', icon: <MenuBook /> },
      ];
    }

    if (user?.role === UserRole.ACCOUNTANT) {
      return [
        ...baseItems,
        { title: 'Fee Relationships', path: '/fees', icon: <Receipt /> },
        { title: 'Students', path: '/students', icon: <Person /> },
        { title: 'Question Papers', path: '/pyq', icon: <MenuBook /> },
        { title: 'Notifications', path: '/notifications', icon: <NotificationsActive /> },
      ];
    }

    if (user?.role === UserRole.LIBRARIAN) {
      return [
        ...baseItems,
        { title: 'Library', path: '/library', icon: <LibraryBooks /> },
        { title: 'Question Papers', path: '/pyq', icon: <MenuBook /> },
        { title: 'Students', path: '/students', icon: <Person /> },
        { title: 'Notifications', path: '/notifications', icon: <NotificationsActive /> },
      ];
    }

    if (user?.role === UserRole.TEACHER) {
      return [
        ...baseItems,
        { title: 'Classes', path: '/classes', icon: <Class /> },
        { title: 'Attendance', path: '/attendance', icon: <Assessment /> },
        { title: 'Student Development', path: '/development', icon: <Insights /> },
        { title: 'Grades', path: '/grades', icon: <Assessment /> },
        { title: 'Students', path: '/students', icon: <People /> },
        { title: 'Assignments', path: '/assignments', icon: <Book /> },
        { title: 'Question Papers', path: '/pyq', icon: <MenuBook /> },
        { title: 'Mock Tests', path: '/mock-tests', icon: <Quiz /> },
      ];
    }

    if (user?.role === UserRole.PARENT) {
      return [
        ...baseItems,
        { title: 'Children', path: '/children', icon: <People /> },
        { title: 'Academic Progress', path: '/progress', icon: <Assessment /> },
        { title: 'Payments', path: '/payments', icon: <Payment /> },
        { title: 'Attendance', path: '/attendance', icon: <CalendarToday /> },
        { title: 'Communication', path: '/communication', icon: <Message /> },
      ];
    }

    if (user?.role === UserRole.STUDENT) {
      return [
        ...baseItems,
        { title: 'My Classes', path: '/classes', icon: <Class /> },
        { title: 'My Grades', path: '/grades', icon: <Assessment /> },
        { title: 'My Attendance', path: '/attendance', icon: <CalendarToday /> },
        { title: 'Assignments', path: '/assignments', icon: <Book /> },
        { title: 'Schedule', path: '/schedule', icon: <CalendarToday /> },
        { title: 'Question Papers', path: '/pyq', icon: <MenuBook /> },
        { title: 'Mock Tests', path: '/mock-tests', icon: <Quiz /> },
      ];
    }

    return baseItems;
  };

  const renderMenuItem = (item: NavItem, level = 0) => {
    if (item.permission && !hasPermission(item.permission)) return null;

    const hasChildren = !!item.children?.length;
    const childActive = hasChildren && item.children!.some((c) => location.pathname === c.path);
    const isActive = location.pathname === item.path || (!!childActive && !isExpanded(item.title));

    return (
      <Box key={item.title}>
        <ListItem disablePadding sx={{ px: 1.5, py: 0.25 }}>
          <ListItemButton
            selected={isActive}
            onClick={() => (hasChildren ? handleExpandClick(item.title) : handleItemClick(item.path))}
            sx={{ pl: 1.5 + level * 1.5, py: 0.85 }}
          >
            <ListItemIcon sx={{ '& svg': { fontSize: 20 } }}>{item.icon}</ListItemIcon>
            <ListItemText
              primary={item.title}
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: isActive ? 600 : 500,
              }}
            />
            {hasChildren && (isExpanded(item.title) ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />)}
          </ListItemButton>
        </ListItem>

        {hasChildren && (
          <Collapse in={isExpanded(item.title)} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children!.map((child) => renderMenuItem(child, level + 1))}
            </List>
          </Collapse>
        )}
      </Box>
    );
  };

  const menuItems = getMenuItems();
  const roleLabel = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '';

  return (
    <Drawer
      variant={variant}
      anchor="left"
      open={open}
      onClose={onToggle}
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, boxSizing: 'border-box' },
      }}
    >
      {/* Top: brand + close on mobile (the temporary drawer overlays the app bar);
          on desktop the persistent drawer sits under the fixed app bar, so we just
          reserve the header height as a spacer — the brand lives in the app bar. */}
      {variant === 'temporary' ? (
        <>
          <Box
            sx={{
              height: HEADER_HEIGHT,
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              px: 2.5,
              flexShrink: 0,
            }}
          >
            <VidyaHiveLogo variant="full" size="medium" color="primary" sx={{ flexGrow: 1 }} />
            <IconButton onClick={onToggle} size="small" aria-label="Close navigation">
              <ChevronLeft />
            </IconButton>
          </Box>
          <Divider />
        </>
      ) : (
        <Box sx={{ height: HEADER_HEIGHT, flexShrink: 0 }} />
      )}

      {/* User */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2 }}>
        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
          {`${user?.firstName?.charAt(0) ?? ''}${user?.lastName?.charAt(0) ?? ''}`.toUpperCase() || <Person />}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" noWrap>
            {user?.firstName} {user?.lastName}
          </Typography>
          <Typography variant="caption" noWrap sx={{ display: 'block' }}>
            {roleLabel}
          </Typography>
        </Box>
      </Box>
      <Divider />

      {/* Nav */}
      <List sx={{ flexGrow: 1, py: 1.5, overflowY: 'auto' }}>
        {menuItems.map((item) => renderMenuItem(item))}
        {user?.role === UserRole.ADMIN && (
          <ListItem disablePadding sx={{ px: 1.5, py: 0.25, mt: 0.5 }}>
            <ListItemButton
              onClick={() => setNavManagerOpen(true)}
              sx={{ pl: 1.5, py: 0.85, color: 'primary.main', border: '1px dashed', borderColor: 'divider', borderRadius: 1 }}
            >
              <ListItemIcon sx={{ color: 'primary.main', '& svg': { fontSize: 20 } }}><Tune /></ListItemIcon>
              <ListItemText primary="Customize menu" primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 600 }} />
            </ListItemButton>
          </ListItem>
        )}
      </List>

      <AdminNavManager open={navManagerOpen} onClose={() => setNavManagerOpen(false)} />

      <Divider />
      <List sx={{ py: 1 }}>
        <ListItem disablePadding sx={{ px: 1.5 }}>
          <ListItemButton onClick={logout} sx={{ py: 0.85, color: 'error.main' }}>
            <ListItemIcon sx={{ color: 'error.main', '& svg': { fontSize: 20 } }}>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }} />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
