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
  Stack,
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
} from '@mui/icons-material';
import { UserRole } from '../../types';
import TabPanel from '../common/TabPanel';

interface ManagedUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  phone?: string;
  isActive: boolean;
  createdAt: string;
  subjects?: string[];
  classTeacherOf?: string;
  grade?: string;
  section?: string;
  associatedStudents?: string[];
}

// Filter option constants
const CLASS_OPTIONS = ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
const SECTION_OPTIONS = ['A', 'B', 'C', 'D'];
const SUBJECT_OPTIONS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'History',
  'Computer Science',
];
const STAFF_ROLES = [UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.LIBRARIAN];

// Helper functions
const getRoleColor = (role: UserRole) => {
  switch (role) {
    case UserRole.ADMIN: return 'error';
    case UserRole.TEACHER: return 'primary';
    case UserRole.STUDENT: return 'success';
    case UserRole.PARENT: return 'warning';
    case UserRole.PRINCIPAL: return 'secondary';
    case UserRole.ACCOUNTANT: return 'info';
    case UserRole.LIBRARIAN: return 'info';
    default: return 'default';
  }
};

const getRoleIcon = (role: UserRole) => {
  switch (role) {
    case UserRole.TEACHER: return <School />;
    default: return <Person />;
  }
};

const formatRoleLabel = (role: UserRole) =>
  role.charAt(0).toUpperCase() + role.slice(1);

const matchesSearchTerm = (user: ManagedUser, term: string) => {
  const t = term.toLowerCase();
  return (
    user.firstName.toLowerCase().includes(t) ||
    user.lastName.toLowerCase().includes(t) ||
    user.email.toLowerCase().includes(t)
  );
};

const UserManagement: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<UserRole | 'all'>('all');
  const [filterClass, setFilterClass] = useState<string>('all');
  const [filterSection, setFilterSection] = useState<string>('all');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [filterStaffType, setFilterStaffType] = useState<UserRole | 'all'>('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<ManagedUser | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Mock data
  const [users, setUsers] = useState<ManagedUser[]>([
    {
      id: '1',
      firstName: 'Anil',
      lastName: 'Admin',
      email: 'admin@school.com',
      role: UserRole.ADMIN,
      phone: '+91 98765 43000',
      isActive: true,
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      firstName: 'Priya',
      lastName: 'Deshpande',
      email: 'priya.deshpande@school.com',
      role: UserRole.TEACHER,
      phone: '+91 98765 43890',
      isActive: true,
      createdAt: '2024-01-20',
      subjects: ['Mathematics', 'Physics'],
      classTeacherOf: 'Grade 10 - A',
    },
    {
      id: '3',
      firstName: 'Arjun',
      lastName: 'Sharma',
      email: 'rohit.sharma@school.com',
      role: UserRole.TEACHER,
      phone: '+91 98765 43891',
      isActive: true,
      createdAt: '2024-02-01',
      subjects: ['Chemistry', 'Biology'],
      classTeacherOf: 'Grade 11 - B',
    },
    {
      id: '4',
      firstName: 'Priya',
      lastName: 'Sharma',
      email: 'priya.sharma@school.com',
      role: UserRole.TEACHER,
      phone: '+91 98765 43893',
      isActive: true,
      createdAt: '2024-02-05',
      subjects: ['English', 'History'],
    },
    {
      id: '5',
      firstName: 'Vikram',
      lastName: 'Patel',
      email: 'vikram.patel@school.com',
      role: UserRole.TEACHER,
      phone: '+91 98765 43894',
      isActive: false,
      createdAt: '2024-02-10',
      subjects: ['Computer Science'],
      classTeacherOf: 'Grade 12 - A',
    },
    {
      id: '6',
      firstName: 'Aanya',
      lastName: 'Iyer',
      email: 'aanya.iyer@school.com',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2024-01-10',
      grade: 'Grade 10',
      section: 'A',
    },
    {
      id: '7',
      firstName: 'Aditya',
      lastName: 'Reddy',
      email: 'aditya.reddy@school.com',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2024-01-12',
      grade: 'Grade 10',
      section: 'B',
    },
    {
      id: '8',
      firstName: 'Riya',
      lastName: 'Nair',
      email: 'advait.kulkarni@school.com',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2024-01-14',
      grade: 'Grade 9',
      section: 'C',
    },
    {
      id: '9',
      firstName: 'Vivaan',
      lastName: 'Menon',
      email: 'myra.shah@school.com',
      role: UserRole.STUDENT,
      isActive: false,
      createdAt: '2024-01-16',
      grade: 'Grade 12',
      section: 'A',
    },
    {
      id: '10',
      firstName: 'Kavya',
      lastName: 'Iyer',
      email: 'kavya.iyer@school.com',
      role: UserRole.PARENT,
      phone: '+91 98765 43892',
      isActive: true,
      createdAt: '2024-01-08',
      associatedStudents: ['Ananya Iyer'],
    },
    {
      id: '11',
      firstName: 'Suresh',
      lastName: 'Nair',
      email: 'vihaan.malhotra@school.com',
      role: UserRole.PARENT,
      phone: '+91 98765 43895',
      isActive: true,
      createdAt: '2024-01-09',
      associatedStudents: ['Advait Kulkarni', 'Myra Shah'],
    },
    {
      id: '12',
      firstName: 'Nisha',
      lastName: 'Reddy',
      email: 'nisha.reddy@school.com',
      role: UserRole.PARENT,
      phone: '+91 98765 43896',
      isActive: true,
      createdAt: '2024-01-11',
      associatedStudents: ['Aditya Rao'],
    },
    {
      id: '13',
      firstName: 'Sunita',
      lastName: 'Khan',
      email: 'sunita.khan@school.com',
      role: UserRole.PRINCIPAL,
      phone: '+91 98765 43897',
      isActive: true,
      createdAt: '2024-01-05',
    },
    {
      id: '14',
      firstName: 'Rajesh',
      lastName: 'Mehta',
      email: 'rajesh.mehta@school.com',
      role: UserRole.ACCOUNTANT,
      phone: '+91 98765 43898',
      isActive: true,
      createdAt: '2024-01-06',
    },
    {
      id: '15',
      firstName: 'Nina',
      lastName: 'Patel',
      email: 'nina.patel@school.com',
      role: UserRole.LIBRARIAN,
      phone: '+91 98765 43899',
      isActive: true,
      createdAt: '2024-01-07',
    },
  ]);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // All Users tab: search + role filter
  const allUsersFiltered = users.filter(
    (user) =>
      matchesSearchTerm(user, searchTerm) &&
      (filterRole === 'all' || user.role === filterRole),
  );

  // Teachers tab: search + class + subject
  const teachersFiltered = users.filter((user) => {
    if (user.role !== UserRole.TEACHER) return false;
    if (!matchesSearchTerm(user, searchTerm)) return false;
    if (filterClass !== 'all') {
      const inClassTeacherOf = (user.classTeacherOf ?? '').startsWith(filterClass);
      if (!inClassTeacherOf) return false;
    }
    if (filterSubject !== 'all' && !(user.subjects ?? []).includes(filterSubject)) {
      return false;
    }
    return true;
  });

  // Students tab: search + grade + section
  const studentsFiltered = users.filter((user) => {
    if (user.role !== UserRole.STUDENT) return false;
    if (!matchesSearchTerm(user, searchTerm)) return false;
    if (filterClass !== 'all' && user.grade !== filterClass) return false;
    if (filterSection !== 'all' && user.section !== filterSection) return false;
    return true;
  });

  // Parents tab: search only
  const parentsFiltered = users.filter(
    (user) => user.role === UserRole.PARENT && matchesSearchTerm(user, searchTerm),
  );

  // Staff tab: search + staff type
  const staffFiltered = users.filter((user) => {
    if (!STAFF_ROLES.includes(user.role)) return false;
    if (!matchesSearchTerm(user, searchTerm)) return false;
    if (filterStaffType !== 'all' && user.role !== filterStaffType) return false;
    return true;
  });

  const handleAddUser = () => {
    setEditingUser(null);
    setOpenDialog(true);
  };

  const handleEditUser = (user: ManagedUser) => {
    setEditingUser(user);
    setOpenDialog(true);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== userId));
    setSnackbar({ open: true, message: 'User deleted successfully', severity: 'success' });
  };

  const handleSaveUser = (userData: Partial<ManagedUser>) => {
    if (editingUser) {
      setUsers((prev) =>
        prev.map((user) => (user.id === editingUser.id ? { ...user, ...userData } : user)),
      );
      setSnackbar({ open: true, message: 'User updated successfully', severity: 'success' });
    } else {
      const newUser: ManagedUser = {
        id: Date.now().toString(),
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        email: userData.email || '',
        role: userData.role || UserRole.STUDENT,
        phone: userData.phone,
        isActive: true,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUsers((prev) => [...prev, newUser]);
      setSnackbar({ open: true, message: 'User added successfully', severity: 'success' });
    }
    setOpenDialog(false);
  };

  const selectSx = { minWidth: { xs: '100%', sm: 160 } };

  return (
    <Box sx={{ p: { xs: 2, md: 1 }, width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          User Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage all users in the school system including teachers, students, parents, and staff.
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
              <Tab label="Staff" />
            </Tabs>
          </Box>

          {/* Contextual Search and Filter Bar */}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              mb: 3,
              mt: 2,
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'stretch', sm: 'center' },
              flexWrap: 'wrap',
            }}
          >
            <TextField
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              sx={{ flexGrow: 1, minWidth: { xs: '100%', sm: 200 } }}
            />

            {/* All Users tab: Role filter */}
            {tabValue === 0 && (
              <FormControl sx={selectSx}>
                <InputLabel>Filter by Role</InputLabel>
                <Select
                  value={filterRole}
                  label="Filter by Role"
                  onChange={(e) => setFilterRole(e.target.value as UserRole | 'all')}
                >
                  <MenuItem value="all">All Roles</MenuItem>
                  <MenuItem value={UserRole.ADMIN}>Admin</MenuItem>
                  <MenuItem value={UserRole.PRINCIPAL}>Principal</MenuItem>
                  <MenuItem value={UserRole.TEACHER}>Teacher</MenuItem>
                  <MenuItem value={UserRole.ACCOUNTANT}>Accountant</MenuItem>
                  <MenuItem value={UserRole.LIBRARIAN}>Librarian</MenuItem>
                  <MenuItem value={UserRole.STUDENT}>Student</MenuItem>
                  <MenuItem value={UserRole.PARENT}>Parent</MenuItem>
                </Select>
              </FormControl>
            )}

            {/* Teachers tab: Class + Subject filters */}
            {tabValue === 1 && (
              <>
                <FormControl sx={selectSx}>
                  <InputLabel>Class</InputLabel>
                  <Select
                    value={filterClass}
                    label="Class"
                    onChange={(e) => setFilterClass(e.target.value)}
                  >
                    <MenuItem value="all">All Classes</MenuItem>
                    {CLASS_OPTIONS.map((c) => (
                      <MenuItem key={c} value={c}>{c}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl sx={selectSx}>
                  <InputLabel>Subject</InputLabel>
                  <Select
                    value={filterSubject}
                    label="Subject"
                    onChange={(e) => setFilterSubject(e.target.value)}
                  >
                    <MenuItem value="all">All Subjects</MenuItem>
                    {SUBJECT_OPTIONS.map((s) => (
                      <MenuItem key={s} value={s}>{s}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </>
            )}

            {/* Students tab: Class + Section filters */}
            {tabValue === 2 && (
              <>
                <FormControl sx={selectSx}>
                  <InputLabel>Class</InputLabel>
                  <Select
                    value={filterClass}
                    label="Class"
                    onChange={(e) => setFilterClass(e.target.value)}
                  >
                    <MenuItem value="all">All Classes</MenuItem>
                    {CLASS_OPTIONS.map((c) => (
                      <MenuItem key={c} value={c}>{c}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl sx={selectSx}>
                  <InputLabel>Section</InputLabel>
                  <Select
                    value={filterSection}
                    label="Section"
                    onChange={(e) => setFilterSection(e.target.value)}
                  >
                    <MenuItem value="all">All Sections</MenuItem>
                    {SECTION_OPTIONS.map((s) => (
                      <MenuItem key={s} value={s}>{s}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </>
            )}

            {/* Staff tab: Staff Type filter */}
            {tabValue === 4 && (
              <FormControl sx={selectSx}>
                <InputLabel>Staff Type</InputLabel>
                <Select
                  value={filterStaffType}
                  label="Staff Type"
                  onChange={(e) => setFilterStaffType(e.target.value as UserRole | 'all')}
                >
                  <MenuItem value="all">All Staff</MenuItem>
                  <MenuItem value={UserRole.PRINCIPAL}>Principal</MenuItem>
                  <MenuItem value={UserRole.ACCOUNTANT}>Accountant</MenuItem>
                  <MenuItem value={UserRole.LIBRARIAN}>Librarian</MenuItem>
                </Select>
              </FormControl>
            )}

            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddUser}
              sx={{ px: 3, minWidth: { xs: '100%', sm: 'auto' }, ml: { sm: 'auto' } }}
            >
              Add User
            </Button>
          </Box>

          {/* Tab Panels */}
          <TabPanel value={tabValue} index={0} pt={3}>
            <AllUsersTable users={allUsersFiltered} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
          <TabPanel value={tabValue} index={1} pt={3}>
            <TeachersTable users={teachersFiltered} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
          <TabPanel value={tabValue} index={2} pt={3}>
            <StudentsTable users={studentsFiltered} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
          <TabPanel value={tabValue} index={3} pt={3}>
            <ParentsTable users={parentsFiltered} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
          <TabPanel value={tabValue} index={4} pt={3}>
            <StaffTable users={staffFiltered} onEdit={handleEditUser} onDelete={handleDeleteUser} />
          </TabPanel>
        </CardContent>
      </Card>

      {/* Add/Edit User Dialog — `key` forces a fresh mount per user so the
          form re-seeds from the selected record (the initializer only runs on mount). */}
      <UserDialog
        key={editingUser?.id ?? 'new'}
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

// Shared table prop type
interface TableProps {
  users: ManagedUser[];
  onEdit: (user: ManagedUser) => void;
  onDelete: (userId: string) => void;
}

// Shared sub-components
const StatusChip: React.FC<{ active: boolean }> = ({ active }) => (
  <Chip
    label={active ? 'Active' : 'Inactive'}
    color={active ? 'success' : 'default'}
    size="small"
  />
);

const RowActions: React.FC<{
  user: ManagedUser;
  onEdit: (user: ManagedUser) => void;
  onDelete: (userId: string) => void;
}> = ({ user, onEdit, onDelete }) => (
  <>
    <IconButton size="small" onClick={() => onEdit(user)}>
      <Edit />
    </IconButton>
    <IconButton size="small" onClick={() => onDelete(user.id)} color="error">
      <Delete />
    </IconButton>
  </>
);

const NameCell: React.FC<{ user: ManagedUser }> = ({ user }) => (
  <Box sx={{ display: 'flex', alignItems: 'center' }}>
    <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>{getRoleIcon(user.role)}</Avatar>
    <Box>
      <Typography variant="subtitle2" fontWeight="bold">
        {user.firstName} {user.lastName}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {user.email}
      </Typography>
    </Box>
  </Box>
);

const EmptyRow: React.FC<{ colSpan: number }> = ({ colSpan }) => (
  <TableRow>
    <TableCell colSpan={colSpan} align="center">
      <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
        No users found.
      </Typography>
    </TableCell>
  </TableRow>
);

const tableContainerSx = { maxHeight: 600, width: '100%', overflowX: 'auto' } as const;

// All Users Table
const AllUsersTable: React.FC<TableProps> = ({ users, onEdit, onDelete }) => (
  <TableContainer component={Paper} sx={tableContainerSx}>
    <Table stickyHeader sx={{ minWidth: 800 }}>
      <TableHead>
        <TableRow>
          <TableCell>User</TableCell>
          <TableCell>Phone</TableCell>
          <TableCell>Role</TableCell>
          <TableCell>Status</TableCell>
          <TableCell align="right">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {users.length === 0 && <EmptyRow colSpan={5} />}
        {users.map((user) => (
          <TableRow key={user.id} hover>
            <TableCell><NameCell user={user} /></TableCell>
            <TableCell>
              {user.phone ? (
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Phone sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                  {user.phone}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">—</Typography>
              )}
            </TableCell>
            <TableCell>
              <Chip
                label={formatRoleLabel(user.role)}
                color={getRoleColor(user.role) as 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error' | 'default'}
                size="small"
                icon={getRoleIcon(user.role)}
              />
            </TableCell>
            <TableCell><StatusChip active={user.isActive} /></TableCell>
            <TableCell align="right">
              <RowActions user={user} onEdit={onEdit} onDelete={onDelete} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

// Teachers Table
const TeachersTable: React.FC<TableProps> = ({ users, onEdit, onDelete }) => (
  <TableContainer component={Paper} sx={tableContainerSx}>
    <Table stickyHeader sx={{ minWidth: 800 }}>
      <TableHead>
        <TableRow>
          <TableCell>Teacher</TableCell>
          <TableCell>Subjects</TableCell>
          <TableCell>Class Teacher Of</TableCell>
          <TableCell>Status</TableCell>
          <TableCell align="right">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {users.length === 0 && <EmptyRow colSpan={5} />}
        {users.map((user) => (
          <TableRow key={user.id} hover>
            <TableCell><NameCell user={user} /></TableCell>
            <TableCell>
              {(user.subjects ?? []).length > 0 ? (
                <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                  {(user.subjects ?? []).map((s) => (
                    <Chip key={s} label={s} size="small" variant="outlined" />
                  ))}
                </Stack>
              ) : (
                <Typography variant="body2" color="text.secondary">—</Typography>
              )}
            </TableCell>
            <TableCell>
              {user.classTeacherOf ? (
                <Chip label={user.classTeacherOf} size="small" color="primary" variant="outlined" />
              ) : (
                <Typography variant="body2" color="text.secondary">—</Typography>
              )}
            </TableCell>
            <TableCell><StatusChip active={user.isActive} /></TableCell>
            <TableCell align="right">
              <RowActions user={user} onEdit={onEdit} onDelete={onDelete} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

// Students Table
const StudentsTable: React.FC<TableProps> = ({ users, onEdit, onDelete }) => (
  <TableContainer component={Paper} sx={tableContainerSx}>
    <Table stickyHeader sx={{ minWidth: 800 }}>
      <TableHead>
        <TableRow>
          <TableCell>Student</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Class &amp; Section</TableCell>
          <TableCell>Status</TableCell>
          <TableCell align="right">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {users.length === 0 && <EmptyRow colSpan={5} />}
        {users.map((user) => (
          <TableRow key={user.id} hover>
            <TableCell><NameCell user={user} /></TableCell>
            <TableCell>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Email sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                {user.email}
              </Box>
            </TableCell>
            <TableCell>
              {user.grade ? `${user.grade}${user.section ? ` - ${user.section}` : ''}` : '—'}
            </TableCell>
            <TableCell><StatusChip active={user.isActive} /></TableCell>
            <TableCell align="right">
              <RowActions user={user} onEdit={onEdit} onDelete={onDelete} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

// Parents Table
const ParentsTable: React.FC<TableProps> = ({ users, onEdit, onDelete }) => (
  <TableContainer component={Paper} sx={tableContainerSx}>
    <Table stickyHeader sx={{ minWidth: 800 }}>
      <TableHead>
        <TableRow>
          <TableCell>Parent</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Phone</TableCell>
          <TableCell>Associated Student</TableCell>
          <TableCell>Status</TableCell>
          <TableCell align="right">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {users.length === 0 && <EmptyRow colSpan={6} />}
        {users.map((user) => (
          <TableRow key={user.id} hover>
            <TableCell><NameCell user={user} /></TableCell>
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
                <Typography variant="body2" color="text.secondary">—</Typography>
              )}
            </TableCell>
            <TableCell>
              {(user.associatedStudents ?? []).length > 0
                ? (user.associatedStudents ?? []).join(', ')
                : '—'}
            </TableCell>
            <TableCell><StatusChip active={user.isActive} /></TableCell>
            <TableCell align="right">
              <RowActions user={user} onEdit={onEdit} onDelete={onDelete} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

// Staff Table
const StaffTable: React.FC<TableProps> = ({ users, onEdit, onDelete }) => (
  <TableContainer component={Paper} sx={tableContainerSx}>
    <Table stickyHeader sx={{ minWidth: 800 }}>
      <TableHead>
        <TableRow>
          <TableCell>Staff</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Role</TableCell>
          <TableCell>Phone</TableCell>
          <TableCell>Status</TableCell>
          <TableCell align="right">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {users.length === 0 && <EmptyRow colSpan={6} />}
        {users.map((user) => (
          <TableRow key={user.id} hover>
            <TableCell><NameCell user={user} /></TableCell>
            <TableCell>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Email sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                {user.email}
              </Box>
            </TableCell>
            <TableCell>
              <Chip
                label={formatRoleLabel(user.role)}
                color={getRoleColor(user.role) as 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error' | 'default'}
                size="small"
              />
            </TableCell>
            <TableCell>
              {user.phone ? (
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Phone sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                  {user.phone}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">—</Typography>
              )}
            </TableCell>
            <TableCell><StatusChip active={user.isActive} /></TableCell>
            <TableCell align="right">
              <RowActions user={user} onEdit={onEdit} onDelete={onDelete} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

// User Dialog Component
interface UserDialogProps {
  open: boolean;
  user: ManagedUser | null;
  onClose: () => void;
  onSave: (userData: Partial<ManagedUser>) => void;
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
      <DialogTitle>{user ? 'Edit User' : 'Add New User'}</DialogTitle>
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
                  <MenuItem value={UserRole.PRINCIPAL}>Principal</MenuItem>
                  <MenuItem value={UserRole.TEACHER}>Teacher</MenuItem>
                  <MenuItem value={UserRole.ACCOUNTANT}>Accountant</MenuItem>
                  <MenuItem value={UserRole.LIBRARIAN}>Librarian</MenuItem>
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
