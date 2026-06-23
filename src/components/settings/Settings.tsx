import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Switch,
  Button,
} from '@mui/material';
import {
  Notifications,
  Security,
  School,
  Payment,
  Assessment,
  People,
  Save,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';

const STORAGE_KEY = 'vidyahive_settings';

interface SettingsState {
  emailNotifications: boolean;
  twoFactorAuth: boolean;
  autoBackup: boolean;
  gradeVisibility: boolean;
  paymentNotifications: boolean;
  attendanceTracking: boolean;
}

const defaultSettings: SettingsState = {
  emailNotifications: true,
  twoFactorAuth: false,
  autoBackup: true,
  gradeVisibility: true,
  paymentNotifications: true,
  attendanceTracking: true,
};

const loadSettings = (): SettingsState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...defaultSettings, ...JSON.parse(stored) };
    }
  } catch (error) {
    console.error('Error loading settings:', error);
  }
  return defaultSettings;
};

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<SettingsState>(loadSettings);

  const handleToggle = (key: keyof SettingsState) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      toast.success('Settings saved');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            System Settings
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Configure system preferences and settings.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Save />}
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </Box>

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
                  <Switch
                    checked={settings.emailNotifications}
                    onChange={() => handleToggle('emailNotifications')}
                  />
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
                  <Switch
                    checked={settings.twoFactorAuth}
                    onChange={() => handleToggle('twoFactorAuth')}
                  />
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
                  <Switch
                    checked={settings.autoBackup}
                    onChange={() => handleToggle('autoBackup')}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center' }}>
                <People sx={{ mr: 1 }} />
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
                  <Switch
                    checked={settings.gradeVisibility}
                    onChange={() => handleToggle('gradeVisibility')}
                  />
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
                  <Switch
                    checked={settings.paymentNotifications}
                    onChange={() => handleToggle('paymentNotifications')}
                  />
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
                  <Switch
                    checked={settings.attendanceTracking}
                    onChange={() => handleToggle('attendanceTracking')}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default Settings;
