import React from 'react';
import { Card, CardContent, Box, Typography, Chip, Stack, Divider } from '@mui/material';
import { CampaignOutlined } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';

const priorityColor = (p: string): 'error' | 'warning' | 'default' =>
  p === 'high' ? 'error' : p === 'normal' ? 'warning' : 'default';

const timeAgo = (iso: string): string => {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.round(diff / 86400000);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  return `${days}d ago`;
};

/**
 * Read-only announcements feed for recipient dashboards (student/parent/teacher),
 * sourced from the shared NotificationContext so broadcasts actually reach people.
 */
const AnnouncementsCard: React.FC<{ limit?: number }> = ({ limit = 4 }) => {
  const { user } = useAuth();
  const { feedFor } = useNotifications();
  const items = (user?.role ? feedFor(user.role) : []).slice(0, limit);

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <CampaignOutlined color="primary" />
          <Typography variant="h6" fontWeight="bold">Announcements</Typography>
        </Box>
        {items.length === 0 ? (
          <Typography variant="body2" color="text.secondary">No announcements right now.</Typography>
        ) : (
          <Stack divider={<Divider flexItem />} spacing={1.5}>
            {items.map((n) => (
              <Box key={n.id}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                  <Typography variant="subtitle2">{n.title}</Typography>
                  <Chip label={n.type} size="small" color={priorityColor(n.priority)} variant="outlined" />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>{n.description}</Typography>
                <Typography variant="caption" color="text.disabled">{timeAgo(n.createdAt)}</Typography>
              </Box>
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
};

export default AnnouncementsCard;
