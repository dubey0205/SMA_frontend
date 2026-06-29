import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Switch,
} from '@mui/material';
import { Close, RestartAlt } from '@mui/icons-material';
import toast from 'react-hot-toast';
import { useAdminNav } from '../../contexts/AdminNavContext';
import { ADMIN_NAV_CATALOG } from '../../config/adminNav';

interface AdminNavManagerProps {
  open: boolean;
  onClose: () => void;
}

/** Lets an admin choose which navigation tabs appear in their sidebar. */
const AdminNavManager: React.FC<AdminNavManagerProps> = ({ open, onClose }) => {
  const { isEnabled, toggle, reset } = useAdminNav();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        Customize Menu
        <IconButton onClick={onClose} size="small" aria-label="Close"><Close /></IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Choose which tabs appear in your sidebar. Dashboard is always shown.
        </Typography>
        <List disablePadding>
          {ADMIN_NAV_CATALOG.map((item) => {
            const on = isEnabled(item.id);
            return (
              <ListItem
                key={item.id}
                disableGutters
                secondaryAction={
                  <Switch
                    edge="end"
                    checked={on}
                    onChange={() => toggle(item.id)}
                    inputProps={{ 'aria-label': `Toggle ${item.title}` }}
                  />
                }
              >
                <ListItemIcon sx={{ color: on ? 'primary.main' : 'text.disabled', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.title}
                  secondary={item.children ? item.children.map((c) => c.title).join(' · ') : item.path}
                  primaryTypographyProps={{ fontWeight: on ? 600 : 500 }}
                />
              </ListItem>
            );
          })}
        </List>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'space-between', px: 3 }}>
        <Button startIcon={<RestartAlt />} color="inherit" onClick={() => { reset(); toast.success('Menu reset to default'); }}>
          Reset to default
        </Button>
        <Button variant="contained" onClick={onClose}>Done</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AdminNavManager;
