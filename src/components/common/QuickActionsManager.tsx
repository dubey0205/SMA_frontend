import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Button,
  IconButton,
  TextField,
  MenuItem,
  Typography,
  List,
  ListItem,
  Divider,
  Tooltip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  ArrowUpward,
  ArrowDownward,
  RestartAlt,
  Close,
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { useQuickActions } from '../../contexts/QuickActionsContext';
import {
  QUICK_ACTION_ICONS,
  QUICK_ACTION_ROUTES,
  getQuickActionIcon,
} from '../../config/quickActions';

interface QuickActionsManagerProps {
  open: boolean;
  onClose: () => void;
}

const emptyDraft = { label: '', icon: 'Add', route: QUICK_ACTION_ROUTES[0].path };

const QuickActionsManager: React.FC<QuickActionsManagerProps> = ({ open, onClose }) => {
  const { actions, addAction, updateAction, removeAction, moveAction, resetActions } = useQuickActions();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState(emptyDraft);
  const [showForm, setShowForm] = useState(false);

  const iconKeys = Object.keys(QUICK_ACTION_ICONS);

  const startAdd = () => {
    setEditingId(null);
    setDraft(emptyDraft);
    setShowForm(true);
  };

  const startEdit = (id: string) => {
    const action = actions.find((a) => a.id === id);
    if (!action) return;
    setEditingId(id);
    setDraft({ label: action.label, icon: action.icon, route: action.route });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!draft.label.trim()) {
      toast.error('Enter a label for the action');
      return;
    }
    if (editingId) {
      updateAction(editingId, { ...draft, label: draft.label.trim() });
      toast.success('Quick action updated');
    } else {
      addAction({ ...draft, label: draft.label.trim() });
      toast.success('Quick action added');
    }
    setShowForm(false);
    setEditingId(null);
    setDraft(emptyDraft);
  };

  const handleDelete = (id: string) => {
    removeAction(id);
    toast.success('Quick action removed');
    if (editingId === id) {
      setShowForm(false);
      setEditingId(null);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        Customize Quick Actions
        <IconButton onClick={onClose} size="small"><Close /></IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Add, edit, reorder or remove the actions shown on your dashboard.
          </Typography>
          <Button startIcon={<Add />} size="small" variant="contained" onClick={startAdd}>
            Add
          </Button>
        </Box>

        {actions.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
            <Typography variant="body2">No quick actions yet. Add one to get started.</Typography>
          </Box>
        ) : (
          <List disablePadding>
            {actions.map((action, index) => (
              <ListItem
                key={action.id}
                disableGutters
                sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.75 }}
                secondaryAction={
                  <Box>
                    <Tooltip title="Move up"><span>
                      <IconButton size="small" disabled={index === 0} onClick={() => moveAction(action.id, 'up')}>
                        <ArrowUpward fontSize="small" />
                      </IconButton>
                    </span></Tooltip>
                    <Tooltip title="Move down"><span>
                      <IconButton size="small" disabled={index === actions.length - 1} onClick={() => moveAction(action.id, 'down')}>
                        <ArrowDownward fontSize="small" />
                      </IconButton>
                    </span></Tooltip>
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => startEdit(action.id)}><Edit fontSize="small" /></IconButton>
                    </Tooltip>
                    <Tooltip title="Remove">
                      <IconButton size="small" color="error" onClick={() => handleDelete(action.id)}><Delete fontSize="small" /></IconButton>
                    </Tooltip>
                  </Box>
                }
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                  <Box sx={{ color: 'primary.main', display: 'flex' }}>{getQuickActionIcon(action.icon)}</Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2" fontWeight={600} noWrap>{action.label}</Typography>
                    <Typography variant="caption" color="text.secondary" noWrap>{action.route}</Typography>
                  </Box>
                </Box>
              </ListItem>
            ))}
          </List>
        )}

        {showForm && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
              {editingId ? 'Edit action' : 'New action'}
            </Typography>
            <Box sx={{ display: 'grid', gap: 2 }}>
              <TextField
                label="Label"
                size="small"
                fullWidth
                value={draft.label}
                onChange={(e) => setDraft((d) => ({ ...d, label: e.target.value }))}
                placeholder="e.g. Add Student"
              />
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                <TextField
                  select
                  label="Icon"
                  size="small"
                  value={draft.icon}
                  onChange={(e) => setDraft((d) => ({ ...d, icon: e.target.value }))}
                >
                  {iconKeys.map((key) => (
                    <MenuItem key={key} value={key}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getQuickActionIcon(key)} {key}
                      </Box>
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  select
                  label="Navigates to"
                  size="small"
                  value={draft.route}
                  onChange={(e) => setDraft((d) => ({ ...d, route: e.target.value }))}
                >
                  {QUICK_ACTION_ROUTES.map((r) => (
                    <MenuItem key={r.path} value={r.path}>{r.label}</MenuItem>
                  ))}
                </TextField>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                <Button onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</Button>
                <Button variant="contained" onClick={handleSave}>{editingId ? 'Update' : 'Add'}</Button>
              </Box>
            </Box>
          </>
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'space-between', px: 3 }}>
        <Button startIcon={<RestartAlt />} color="inherit" onClick={() => { resetActions(); toast.success('Reset to defaults'); }}>
          Reset to defaults
        </Button>
        <Button variant="contained" onClick={onClose}>Done</Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuickActionsManager;
