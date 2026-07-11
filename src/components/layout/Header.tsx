import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Box,
  Divider,
  ListItemIcon,
  Tooltip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  NotificationsNone,
  AccountCircle,
  Settings,
  Logout,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { UserRole } from '../../types';
import { HEADER_HEIGHT } from '../../theme/theme';
import VidyaHiveLogo from '../common/VidyaHiveLogo';

// Compact "x ago" label from an ISO timestamp.
const timeAgo = (iso: string): string => {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return `${days}d ago`;
};

// Roles that can open the full Notifications management screen.
const CAN_VIEW_ALL = [UserRole.ADMIN, UserRole.ACCOUNTANT, UserRole.LIBRARIAN];

interface HeaderProps {
  onSidebarToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSidebarToggle }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState<null | HTMLElement>(null);
  const { user, logout } = useAuth();
  const { feedFor } = useNotifications();
  const navigate = useNavigate();

  const goTo = (path: string) => {
    handleMenuClose();
    navigate(path);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleNotificationMenuOpen = (event: React.MouseEvent<HTMLElement>) =>
    setNotificationAnchorEl(event.currentTarget);
  const handleMenuClose = () => {
    setAnchorEl(null);
    setNotificationAnchorEl(null);
  };
  const handleLogout = () => {
    logout();
    handleMenuClose();
  };

  // Notifications from the shared store, filtered to this role's audience.
  const feed = user?.role ? feedFor(user.role) : [];
  const recent = feed.slice(0, 5);
  const unreadCount = feed.length;
  const canViewAll = !!user && CAN_VIEW_ALL.includes(user.role);

  const roleLabel = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '';
  const initials = `${user?.firstName?.charAt(0) ?? ''}${user?.lastName?.charAt(0) ?? ''}`.toUpperCase();

  return (
    <AppBar position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
      <Toolbar sx={{ minHeight: `${HEADER_HEIGHT}px !important`, px: { xs: 1.5, sm: 3 }, gap: 1 }}>
        <IconButton aria-label="toggle navigation" edge="start" onClick={onSidebarToggle}>
          <MenuIcon />
        </IconButton>

        <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <VidyaHiveLogo variant="full" size="small" color="primary" />
          <Typography
            variant="caption"
            noWrap
            sx={{ display: { xs: 'none', md: 'block' }, color: 'text.secondary', borderLeft: '1px solid', borderColor: 'divider', pl: 1.5 }}
          >
            School Management System
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Tooltip title="Notifications">
            <IconButton onClick={handleNotificationMenuOpen} aria-label={`Notifications, ${unreadCount} unread`}>
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsNone />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Account">
            <IconButton onClick={handleProfileMenuOpen} aria-label="Account menu" sx={{ ml: 0.5, p: 0.5 }}>
              <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: '0.8125rem' }}>
                {initials}
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>

        {/* Notifications Menu */}
        <Menu
          anchorEl={notificationAnchorEl}
          open={Boolean(notificationAnchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{ paper: { sx: { width: 340, maxHeight: 420 } } }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle1" fontWeight={700}>Notifications</Typography>
          </Box>
          <Divider />
          {recent.length === 0 ? (
            <MenuItem disabled>
              <Typography variant="body2">No notifications</Typography>
            </MenuItem>
          ) : (
            recent.map((notification) => (
              <MenuItem
                key={notification.id}
                onClick={() => (canViewAll ? goTo('/notifications') : handleMenuClose())}
                sx={{
                  py: 1.5,
                  px: 2,
                  alignItems: 'flex-start',
                  whiteSpace: 'normal',
                  borderLeft: '3px solid',
                  borderColor: notification.priority === 'high' ? 'error.main' : 'primary.main',
                  bgcolor: 'action.hover',
                }}
              >
                <Box sx={{ width: '100%' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                    <Typography variant="subtitle2">{notification.title}</Typography>
                    <Typography variant="caption" sx={{ flexShrink: 0 }}>{timeAgo(notification.createdAt)}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ mt: 0.25 }}>{notification.description}</Typography>
                </Box>
              </MenuItem>
            ))
          )}
          {canViewAll && recent.length > 0 && (
            <>
              <Divider />
              <MenuItem onClick={() => goTo('/notifications')} sx={{ justifyContent: 'center', color: 'primary.main', fontWeight: 600 }}>
                View all notifications
              </MenuItem>
            </>
          )}
        </Menu>

        {/* User Profile Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{ paper: { sx: { width: 240 } } }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle2">{user?.firstName} {user?.lastName}</Typography>
            <Typography variant="caption" sx={{ display: 'block' }} noWrap>{user?.email}</Typography>
            {roleLabel && (
              <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>{roleLabel}</Typography>
            )}
          </Box>
          <Divider />
          <MenuItem onClick={() => goTo('/profile')}>
            <ListItemIcon><AccountCircle fontSize="small" /></ListItemIcon>
            Profile
          </MenuItem>
          {user?.role === UserRole.ADMIN && (
            <MenuItem onClick={() => goTo('/settings')}>
              <ListItemIcon><Settings fontSize="small" /></ListItemIcon>
              Settings
            </MenuItem>
          )}
          <Divider />
          <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
            <ListItemIcon><Logout fontSize="small" sx={{ color: 'error.main' }} /></ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
