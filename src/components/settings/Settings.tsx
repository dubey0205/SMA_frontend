import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Switch,
} from '@mui/material';
import {
  Notifications,
  Security,
  School,
  Payment,
  Assessment,
  People,
  Settings as SettingsIcon,
} from '@mui/icons-material';

const Settings: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          System Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Configure system preferences and settings.
        </Typography>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Settings panel is under development. This will include system configuration options.
      </Alert>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center' }}>
                <SettingsIcon sx={{ mr: 1 }} />
                General Settings
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <Notifications />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Email Notifications" 
                    secondary="Receive email notifications for important events"
                  />
                  <Switch defaultChecked />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemIcon>
                    <Security />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Two-Factor Authentication" 
                    secondary="Enable additional security for user accounts"
                  />
                  <Switch />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemIcon>
                    <School />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Auto Backup" 
                    secondary="Automatically backup system data daily"
                  />
                  <Switch defaultChecked />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center' }}>
                <People />
                User Management
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <Assessment />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Grade Visibility" 
                    secondary="Allow students to view their grades"
                  />
                  <Switch defaultChecked />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemIcon>
                    <Payment />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Payment Notifications" 
                    secondary="Send payment reminders to parents"
                  />
                  <Switch defaultChecked />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemIcon>
                    <School />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Attendance Tracking" 
                    secondary="Enable automatic attendance tracking"
                  />
                  <Switch defaultChecked />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Box sx={{ mt: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Coming Soon
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Additional settings features including:
            </Typography>
            <Box component="ul" sx={{ mt: 1, pl: 2 }}>
              <Typography component="li" variant="body2" color="text.secondary">
                School information and branding
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                Academic calendar configuration
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                Fee structure management
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                User role permissions
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                System maintenance tools
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Settings; 