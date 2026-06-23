import React, { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Divider,
  Tabs,
  Tab,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Badge,
} from '@mui/material';
import {
  Message,
  Send,
  Notifications,
  Announcement,
  Close,
  Reply,
} from '@mui/icons-material';

interface Message {
  id: string;
  from: string;
  to: string;
  subject: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  type: 'inbox' | 'sent';
  senderAvatar: string;
  senderRole: string;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  priority: 'low' | 'medium' | 'high';
  category: 'general' | 'academic' | 'event' | 'emergency';
}

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'message' | 'announcement' | 'event' | 'reminder';
}

const Communication: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openComposeDialog, setOpenComposeDialog] = useState(false);
  const [openMessageDialog, setOpenMessageDialog] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [composeForm, setComposeForm] = useState({
    to: '',
    subject: '',
    content: '',
  });

  // Mock data
  const messages: Message[] = [
    {
      id: '1',
      from: 'Sarah Johnson',
      to: 'Mike Parent',
      subject: 'Emma\'s Progress Update',
      content: 'Hi Mr. Parent, I wanted to update you on Emma\'s excellent progress in Mathematics this month. She has shown remarkable improvement and is actively participating in class discussions. Please let me know if you have any questions.',
      timestamp: '2026-01-15T10:30:00Z',
      isRead: false,
      type: 'inbox',
      senderAvatar: 'SJ',
      senderRole: 'Mathematics Teacher',
    },
    {
      id: '2',
      from: 'Mike Parent',
      to: 'Sarah Johnson',
      subject: 'Re: Emma\'s Progress Update',
      content: 'Thank you for the update, Ms. Johnson. Emma has been very enthusiastic about math lately. We\'re glad to see her doing well.',
      timestamp: '2026-01-15T14:20:00Z',
      isRead: true,
      type: 'sent',
      senderAvatar: 'MP',
      senderRole: 'Parent',
    },
    {
      id: '3',
      from: 'School Administration',
      to: 'Mike Parent',
      subject: 'Parent-Teacher Meeting Reminder',
      content: 'This is a reminder that the parent-teacher meeting is scheduled for next Friday at 3:00 PM. Please confirm your attendance.',
      timestamp: '2026-01-14T09:15:00Z',
      isRead: true,
      type: 'inbox',
      senderAvatar: 'SA',
      senderRole: 'Administration',
    },
  ];

  const announcements: Announcement[] = [
    {
      id: '1',
      title: 'Annual Sports Day - January 25th',
      content: 'We are excited to announce our annual sports day on January 25th. All parents are invited to attend and cheer for their children. The event will start at 9:00 AM and include various athletic competitions.',
      author: 'School Administration',
      timestamp: '2026-01-15T08:00:00Z',
      priority: 'high',
      category: 'event',
    },
    {
      id: '2',
      title: 'Library Week Celebration',
      content: 'Next week we will be celebrating Library Week with various activities including book fairs, reading sessions, and author visits. Students are encouraged to participate actively.',
      author: 'Library Department',
      timestamp: '2026-01-14T10:30:00Z',
      priority: 'medium',
      category: 'academic',
    },
    {
      id: '3',
      title: 'Holiday Schedule Update',
      content: 'Please note that the school will be closed on February 1st for Republic Day. Classes will resume on February 2nd.',
      author: 'School Administration',
      timestamp: '2026-01-13T16:45:00Z',
      priority: 'low',
      category: 'general',
    },
  ];

  const notifications: Notification[] = [
    {
      id: '1',
      title: 'New Message from Teacher',
      message: 'You have received a new message from Sarah Johnson regarding Emma\'s progress.',
      timestamp: '2026-01-15T10:30:00Z',
      isRead: false,
      type: 'message',
    },
    {
      id: '2',
      title: 'Sports Day Reminder',
      message: 'Annual Sports Day is tomorrow. Don\'t forget to attend!',
      timestamp: '2026-01-14T15:20:00Z',
      isRead: false,
      type: 'event',
    },
    {
      id: '3',
      title: 'Parent-Teacher Meeting',
      message: 'Your parent-teacher meeting is scheduled for next Friday.',
      timestamp: '2026-01-13T09:00:00Z',
      isRead: true,
      type: 'reminder',
    },
  ];

  const teachers = [
    { id: '1', name: 'Sarah Johnson', subject: 'Mathematics', avatar: 'SJ' },
    { id: '2', name: 'Michael Brown', subject: 'Physics', avatar: 'MB' },
    { id: '3', name: 'Emma Davis', subject: 'Chemistry', avatar: 'ED' },
    { id: '4', name: 'Lisa Wilson', subject: 'English', avatar: 'LW' },
  ];

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleComposeMessage = () => {
    setOpenComposeDialog(true);
  };

  const handleSendMessage = () => {
    setComposeForm({ to: '', subject: '', content: '' });
    setOpenComposeDialog(false);
    toast.success('Message sent');
  };

  const handleViewMessage = (message: Message) => {
    setSelectedMessage(message);
    setOpenMessageDialog(true);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'default';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'event': return 'primary';
      case 'academic': return 'success';
      case 'emergency': return 'error';
      default: return 'default';
    }
  };

  const unreadMessages = messages.filter(m => !m.isRead && m.type === 'inbox').length;
  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Communication
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Stay connected with teachers and school administration.
        </Typography>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Message sx={{ mr: 1 }} />
                Messages
                {unreadMessages > 0 && (
                  <Badge badgeContent={unreadMessages} color="error" sx={{ ml: 1 }} />
                )}
              </Box>
            } 
          />
          <Tab 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Announcement sx={{ mr: 1 }} />
                Announcements
              </Box>
            } 
          />
          <Tab 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Notifications sx={{ mr: 1 }} />
                Notifications
                {unreadNotifications > 0 && (
                  <Badge badgeContent={unreadNotifications} color="error" sx={{ ml: 1 }} />
                )}
              </Box>
            } 
          />
        </Tabs>
      </Box>

      {/* Messages Tab */}
      {activeTab === 0 && (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">Messages</Typography>
            <Button
              variant="contained"
              startIcon={<Send />}
              onClick={handleComposeMessage}
            >
              Compose Message
            </Button>
          </Box>

          <Card>
            <CardContent>
              <List>
                {messages.map((message, index) => (
                  <React.Fragment key={message.id}>
                    <ListItem 
                      onClick={() => handleViewMessage(message)}
                      sx={{ 
                        backgroundColor: !message.isRead ? 'action.hover' : 'transparent',
                        '&:hover': { backgroundColor: 'action.hover' },
                        cursor: 'pointer'
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          {message.senderAvatar}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="subtitle1" fontWeight={!message.isRead ? 'bold' : 'normal'}>
                              {message.from}
                            </Typography>
                            <Chip 
                              label={message.senderRole} 
                              size="small" 
                              variant="outlined"
                              color="primary"
                            />
                            {message.type === 'sent' && (
                              <Chip label="Sent" size="small" color="success" />
                            )}
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="subtitle2" fontWeight={!message.isRead ? 'bold' : 'normal'}>
                              {message.subject}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" noWrap>
                              {message.content}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(message.timestamp).toLocaleString()}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < messages.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      )}

      {/* Announcements Tab */}
      {activeTab === 1 && (
        <Box>
          <Typography variant="h6" sx={{ mb: 3 }}>School Announcements</Typography>
          <Box sx={{ display: 'grid', gap: 2 }}>
            {announcements.map((announcement) => (
              <Card key={announcement.id}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" fontWeight="bold">
                      {announcement.title}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip 
                        label={announcement.priority} 
                        size="small" 
                        color={getPriorityColor(announcement.priority)}
                      />
                      <Chip 
                        label={announcement.category} 
                        size="small" 
                        color={getCategoryColor(announcement.category)}
                        variant="outlined"
                      />
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {announcement.content}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="caption" color="text.secondary">
                      By: {announcement.author}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(announcement.timestamp).toLocaleString()}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      )}

      {/* Notifications Tab */}
      {activeTab === 2 && (
        <Box>
          <Typography variant="h6" sx={{ mb: 3 }}>Notifications</Typography>
          <Card>
            <CardContent>
              <List>
                {notifications.map((notification, index) => (
                  <React.Fragment key={notification.id}>
                    <ListItem 
                      sx={{ 
                        backgroundColor: !notification.isRead ? 'action.hover' : 'transparent'
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          <Notifications />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="subtitle1" fontWeight={!notification.isRead ? 'bold' : 'normal'}>
                            {notification.title}
                          </Typography>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {notification.message}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(notification.timestamp).toLocaleString()}
                            </Typography>
                          </Box>
                        }
                      />
                      <Chip label={notification.type} size="small" variant="outlined" />
                    </ListItem>
                    {index < notifications.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      )}

      {/* Compose Message Dialog */}
      <Dialog open={openComposeDialog} onClose={() => setOpenComposeDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6">Compose Message</Typography>
            <IconButton onClick={() => setOpenComposeDialog(false)}>
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>To</InputLabel>
              <Select
                value={composeForm.to}
                label="To"
                onChange={(e) => setComposeForm({ ...composeForm, to: e.target.value })}
              >
                {teachers.map((teacher) => (
                  <MenuItem key={teacher.id} value={teacher.name}>
                    {teacher.name} - {teacher.subject}
                  </MenuItem>
                ))}
                <MenuItem value="School Administration">School Administration</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Subject"
              value={composeForm.subject}
              onChange={(e) => setComposeForm({ ...composeForm, subject: e.target.value })}
            />
            <TextField
              fullWidth
              label="Message"
              multiline
              rows={6}
              value={composeForm.content}
              onChange={(e) => setComposeForm({ ...composeForm, content: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenComposeDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSendMessage}
            disabled={!composeForm.to || !composeForm.subject || !composeForm.content}
          >
            Send Message
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Message Dialog */}
      <Dialog open={openMessageDialog} onClose={() => setOpenMessageDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6">Message Details</Typography>
            <IconButton onClick={() => setOpenMessageDialog(false)}>
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedMessage && (
            <Box sx={{ mt: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                  {selectedMessage.senderAvatar}
                </Avatar>
                <Box>
                  <Typography variant="h6">{selectedMessage.from}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedMessage.senderRole}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {selectedMessage.subject}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {new Date(selectedMessage.timestamp).toLocaleString()}
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body1">
                {selectedMessage.content}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            startIcon={<Reply />}
            onClick={() => {
              setOpenMessageDialog(false);
              if (selectedMessage) {
                setComposeForm({ to: selectedMessage.from, subject: `Re: ${selectedMessage.subject}`, content: '' });
                setOpenComposeDialog(true);
              }
            }}
          >
            Reply
          </Button>
          <Button onClick={() => setOpenMessageDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Communication; 