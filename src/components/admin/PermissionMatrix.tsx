import React from 'react';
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
} from '@mui/material';
import { CheckCircle, RemoveCircleOutline } from '@mui/icons-material';
import { UserRole } from '../../types';
import { ALL_PERMISSIONS, ROLE_LABELS, roleHasPermission } from '../../config/permissions';

const ROLES = Object.values(UserRole);

/** Read-only roles × permissions grid (client-side RBAC matrix). */
const PermissionMatrix: React.FC = () => {
  // Group permissions for readability.
  const groups = Array.from(new Set(ALL_PERMISSIONS.map((p) => p.group)));

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Permission Matrix
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Role-based access control across the platform. Each role only sees the menus, routes and actions it is permitted.
        </Typography>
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
                        return (
                          <TableCell key={role} align="center">
                            {allowed ? (
                              <CheckCircle sx={{ fontSize: 18, color: 'success.main' }} />
                            ) : (
                              <RemoveCircleOutline sx={{ fontSize: 18, color: 'text.disabled' }} />
                            )}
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
