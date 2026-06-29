import React from 'react';
import { Box } from '@mui/material';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
  /** Top padding applied when active (defaults to 3). */
  pt?: number;
}

/** Shared tab panel — replaces the near-identical copies in UserManagement, FeeManagement, LibraryManagement, EmployeeManagement. */
const TabPanel: React.FC<TabPanelProps> = ({ children, value, index, pt = 3 }) => (
  <div role="tabpanel" hidden={value !== index} id={`tabpanel-${index}`} aria-labelledby={`tab-${index}`}>
    {value === index && <Box sx={{ pt }}>{children}</Box>}
  </div>
);

export default TabPanel;
