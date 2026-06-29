import React, { useReducer } from 'react';
import {
  Box,
  Card,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Checkbox,
  Button,
  Tooltip,
} from '@mui/material';
import { Lock, RestartAlt } from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { UserRole } from '../../types';
import {
  ALL_PERMISSIONS,
  ROLE_LABELS,
  roleHasPermission,
  setRolePermission,
  resetRolePermissions,
} from '../../config/permissions';

const ROLES = Object.values(UserRole);

/** Editable roles × permissions grid (client-side RBAC matrix). */
const PermissionMatrix: React.FC = () => {
  // The permission store lives in the config module; bump this to re-render after edits.
  const [, forceUpdate] = useReducer((x: number) => x + 1, 0);

  // Group permissions for readability.
  const groups = Array.from(new Set(ALL_PERMISSIONS.map((p) => p.group)));

  const handleToggle = (role: UserRole, key: string, allowed: boolean) => {
    setRolePermission(role, key, allowed);
    forceUpdate();
  };

  const handleReset = () => {
    resetRolePermissions();
    forceUpdate();
    toast.success('Permissions reset to defaults');
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box
        sx={{
          mb: 3,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Permission Matrix
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Role-based access control across the platform. Tick or untick a box to grant or revoke a
            permission for a role — changes are saved automatically. Admin always has full access.
          </Typography>
        </Box>
        <Button variant="outlined" startIcon={<RestartAlt />} onClick={handleReset} sx={{ whiteSpace: 'nowrap' }}>
          Reset to defaults
        </Button>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {ROLES.map((role) => {
          const count = role === UserRole.ADMIN
            ? 'all'
            : `${ALL_PERMISSIONS.filter((p) => roleHasPermission(role, p.key)).length} perms`;
          return (
            <Chip
              key={role}
              label={`${ROLE_LABELS[role]} · ${count}`}
              color={role === UserRole.ADMIN ? 'primary' : 'default'}
              variant={role === UserRole.ADMIN ? 'filled' : 'outlined'}
              size="small"
            />
          );
        })}
      </Box>

      <Card>
        <TableContainer sx={{ maxHeight: '70vh' }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, minWidth: 220 }}>Permission</TableCell>
                {ROLES.map((role) => (
                  <TableCell key={role} align="center" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {ROLE_LABELS[role]}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {groups.map((group) => (
                <React.Fragment key={group}>
                  <TableRow>
                    <TableCell
                      colSpan={ROLES.length + 1}
                      sx={{ bgcolor: 'grey.50', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.04em' }}
                    >
                      {group}
                    </TableCell>
                  </TableRow>
                  {ALL_PERMISSIONS.filter((p) => p.group === group).map((perm) => (
                    <TableRow key={perm.key} hover>
                      <TableCell>{perm.label}</TableCell>
                      {ROLES.map((role) => {
                        const allowed = roleHasPermission(role, perm.key);
                        // Admin is always all-access and not editable.
                        if (role === UserRole.ADMIN) {
                          return (
                            <TableCell key={role} align="center">
                              <Tooltip title="Admin always has full access">
                                <Lock sx={{ fontSize: 16, color: 'text.disabled' }} />
                              </Tooltip>
                            </TableCell>
                          );
                        }
                        return (
                          <TableCell key={role} align="center" sx={{ p: 0.5 }}>
                            <Checkbox
                              size="small"
                              checked={allowed}
                              onChange={(e) => handleToggle(role, perm.key, e.target.checked)}
                              inputProps={{ 'aria-label': `${ROLE_LABELS[role]} – ${perm.label}` }}
                            />
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default PermissionMatrix;
