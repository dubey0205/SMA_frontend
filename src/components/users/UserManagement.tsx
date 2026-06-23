import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Tabs,
  Tab,
  Button,
  IconButton,
  Chip,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Search,   
  Person,
  School,
  Email,
  Phone,
  CalendarToday,
} from '@mui/icons-material';
import { UserRole } from '../../types';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  phone?: string;
  isActive: boolean;
  createdAt: string;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`user-tabpanel-${index}`}
      aria-labelledby={`user-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

// Helper functions
const getRoleColor = (role: UserRole) => {
  switch (role) {
    case UserRole.ADMIN: return 'error';
    case UserRole.TEACHER: return 'primary';
    case UserRole.STUDENT: return 'success';
    case UserRole.PARENT: return 'warning';
    default: return 'default';
  }
};

const getRoleIcon = (role: UserRole) => {
  switch (role) {
    case UserRole.ADMIN: return <Person />;
    case UserRole.TEACHER: return <School />;
    case UserRole.STUDENT: return <Person />;
    case UserRole.PARENT: return <Person />;
    default: return <Person />;
  }
};

const UserManagement: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<UserRole | 'all'>('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Mock data
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      firstName: 'John',
      lastName: 'Admin',
      email: 'admin@school.com',
      role: UserRole.ADMIN,
      isActive: true,
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      firstName: 'Sarah',
      lastName: 'Teacher',
      email: 'sarah.teacher@school.com',
      role: UserRole.TEACHER,
      phone: '+1234567890',
      isActive: true,
      createdAt: '2024-01-20',
    },
    {
      id: '3',
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike.johnson@school.com',
      role: UserRole.TEACHER,
      phone: '+1234567891',
      isActive: true,
      createdAt: '2024-02-01',
    },
    {
      id: '4',
      firstName: 'Emma',
      lastName: 'Student',
      email: 'emma.student@school.com',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2024-01-10',
    },
    {
      id: '5',
      firstName: 'Alex',
      lastName: 'Wilson',
      email: 'alex.wilson@school.com',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2024-01-12',
    },
    {
      id: '6',
      firstName: 'Lisa',
      lastName: 'Parent',
      email: 'lisa.parent@school.com',
      role: UserRole.PARENT,
      phone: '+1234567892',
      isActive: true,
      createdAt: '2024-01-08',
    },
  ]);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    
    return matchesSearch && matchesRole;
  });

  const getUsersByRole = (role: UserRole) => {
    return filteredUsers.filter(user => user.role === role);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setOpenDialog(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setOpenDialog(true);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(user => user.id !== userId));
    setSnackbar({ open: true, message: 'User deleted successfully', severity: 'success' });
  };

  const handleSaveUser = (userData: Partial<User>) => {
    if (editingUser) {
      // Edit existing user
      setUsers(prev => prev.map(user => 
        user.id === editingUser.id ? { ...user, ...userData } : user
      ));
      setSnackbar({ open: true, message: 'User updated successfully', severity: 'success' });
    } else {
      // Add new user
      const newUser: User = {
        id: Date.now().toString(),
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        email: userData.email || '',
        role: userData.role || UserRole.STUDENT,
        phone: userData.phone,
        isActive: true,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUsers(prev => [...prev, newUser]);
      setSnackbar({ open: true, message: 'User added successfully', severity: 'success' });
    }
    setOpenDialog(false);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 1 }, width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          User Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage all users in the school system including teachers, students, and parents.
        </Typography>
      </Box>

      <Card sx={{ width: '100%', maxWidth: '100%' }}>
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="user management tabs">
              <Tab label="All Users" />
              <Tab label="Teachers" />
              <Tab label="Students" />
              <Tab label="Parents" />
            </Tabs>
          </Box>

          {/* Search and Filter Bar */}
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            mb: 3, 
            mt: 2,
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' }
          }}>
            <TextField
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              sx={{ flexGrow: 1, minWidth: { xs: '100%', sm: 200 } }}
            />
            <FormControl sx={{ minWidth: { xs: '100%', sm: 120 } }}>
              <InputLabel>Filter by Role</InputLabel>
              <Select
                value={filterRole}
                label="Filter by Role"
                onChange={(e) => setFilterRole(e.target.value as UserRole | 'all')}
              >
                <MenuItem value="all">All Roles</MenuItem>
                <MenuItem value={UserRole.ADMIN}>Admin</MenuItem>
                <MenuItem value={UserRole.TEACHER}>Teacher</MenuItem>
                <MenuItem value={UserRole.STUDENT}>Student</MenuItem>
                <MenuItem value={UserRole.PARENT}>Parent</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddUser}
              sx={{ 
                px: 3,
                minWidth: { xs: '100%', sm: 'auto' }
              }}
            >
              Add User
            </Button>
          </Box>

          {/* Tab Panels */}
          <TabPanel value={tabValue} index={0}>
            <UserTable users={filteredUsers} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <UserTable users={getUsersByRole(UserRole.TEACHER)} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            <UserTable users={getUsersByRole(UserRole.STUDENT)} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
          <TabPanel value={tabValue} index={3}>
            <UserTable users={getUsersByRole(UserRole.PARENT)} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
        </CardContent>
      </Card>

      {/* Add/Edit User Dialog */}
      <UserDialog
        open={openDialog}
        user={editingUser}
        onClose={() => setOpenDialog(false)}
        onSave={handleSaveUser}
      />

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

// User Table Component
interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (userId: string) => void;
}

const UserTable: React.FC<UserTableProps> = ({ users, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper} sx={{ 
      maxHeight: 600,
      width: '100%',
      overflowX: 'auto'
    }}>
      <Table stickyHeader sx={{ minWidth: 800 }}>
        <TableHead>
          <TableRow>
            <TableCell>User</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Created</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id} hover>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                    {getRoleIcon(user.role)}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {user.firstName} {user.lastName}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Email sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                  {user.email}
                </Box>
              </TableCell>
              <TableCell>
                {user.phone ? (
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Phone sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                    {user.phone}
                  </Box>
                ) : (
                  <Typography variant="body2" color="text.secondary">-</Typography>
                )}
              </TableCell>
              <TableCell>
                <Chip
                  label={user.role}
                  color={getRoleColor(user.role) as 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error' | 'default'}
                  size="small"
                  icon={getRoleIcon(user.role)}
                />
              </TableCell>
              <TableCell>
                <Chip
                  label={user.isActive ? 'Active' : 'Inactive'}
                  color={user.isActive ? 'success' : 'default'}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <CalendarToday sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                  {new Date(user.createdAt).toLocaleDateString()}
                </Box>
              </TableCell>
              <TableCell align="right">
                <IconButton size="small" onClick={() => onEdit(user)}>
                  <Edit />
                </IconButton>
                <IconButton size="small" onClick={() => onDelete(user.id)} color="error">
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

// User Dialog Component
interface UserDialogProps {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onSave: (userData: Partial<User>) => void;
}

const UserDialog: React.FC<UserDialogProps> = ({ open, user, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    role: user?.role || UserRole.STUDENT,
    phone: user?.phone || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {user ? 'Edit User' : 'Add New User'}
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={formData.role}
                  label="Role"
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                >
                  <MenuItem value={UserRole.ADMIN}>Admin</MenuItem>
                  <MenuItem value={UserRole.TEACHER}>Teacher</MenuItem>
                  <MenuItem value={UserRole.STUDENT}>Student</MenuItem>
                  <MenuItem value={UserRole.PARENT}>Parent</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Phone (Optional)"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {user ? 'Update' : 'Add'} User
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default UserManagement; 