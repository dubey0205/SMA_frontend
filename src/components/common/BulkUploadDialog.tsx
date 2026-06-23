import React, { useRef, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Button,
  IconButton,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  Paper,
} from '@mui/material';
import {
  Close,
  Download,
  UploadFile,
  CheckCircle,
  ErrorOutline,
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { parseExcelFile, downloadTemplate } from '../../utils/exporters';

export interface BulkColumn {
  key: string;
  label: string;
  required?: boolean;
  email?: boolean;
}

interface BulkUploadDialogProps {
  open: boolean;
  onClose: () => void;
  /** Entity name, e.g. "Students". */
  title: string;
  columns: BulkColumn[];
  /** Column key used for duplicate detection. */
  keyField: string;
  /** Existing keys (lower-cased) to reject as duplicates. */
  existingKeys: Set<string>;
  sampleRows: Record<string, string>[];
  onImport: (rows: Record<string, string>[]) => void;
}

interface ParsedRow {
  values: Record<string, string>;
  errors: string[];
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BulkUploadDialog: React.FC<BulkUploadDialogProps> = ({
  open,
  onClose,
  title,
  columns,
  keyField,
  existingKeys,
  sampleRows,
  onImport,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [fileName, setFileName] = useState('');

  const reset = () => {
    setRows([]);
    setFileName('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleDownloadTemplate = async () => {
    await downloadTemplate(
      `${title.toLowerCase()}-template.xlsx`,
      columns.map((c) => c.label),
      sampleRows,
    );
    toast.success('Template downloaded');
  };

  const handleFile = async (file: File) => {
    try {
      const parsed = await parseExcelFile(file);
      if (!parsed.length) {
        toast.error('The file appears to be empty');
        return;
      }
      const seen = new Set<string>();
      const validated: ParsedRow[] = parsed.map((raw) => {
        // Map by header label (case-insensitive).
        const values: Record<string, string> = {};
        columns.forEach((col) => {
          const matchKey = Object.keys(raw).find(
            (k) => k.toLowerCase() === col.label.toLowerCase(),
          );
          values[col.key] = matchKey ? raw[matchKey] : '';
        });

        const errors: string[] = [];
        columns.forEach((col) => {
          if (col.required && !values[col.key]) errors.push(`${col.label} is required`);
          if (col.email && values[col.key] && !EMAIL_RE.test(values[col.key])) {
            errors.push(`Invalid ${col.label}`);
          }
        });

        const keyVal = values[keyField]?.toLowerCase();
        if (keyVal) {
          if (existingKeys.has(keyVal)) errors.push('Duplicate (already exists)');
          else if (seen.has(keyVal)) errors.push('Duplicate row in file');
          else seen.add(keyVal);
        }

        return { values, errors };
      });

      setRows(validated);
      setFileName(file.name);
    } catch {
      toast.error('Could not read the file. Please use the template format.');
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const validRows = rows.filter((r) => r.errors.length === 0);
  const errorCount = rows.length - validRows.length;

  const handleImport = () => {
    if (!validRows.length) {
      toast.error('No valid rows to import');
      return;
    }
    onImport(validRows.map((r) => r.values));
    toast.success(`${validRows.length} ${title.toLowerCase()} imported`);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        Bulk Upload {title}
        <IconButton onClick={handleClose} size="small"><Close /></IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center', mb: 2 }}>
          <Button variant="outlined" startIcon={<Download />} onClick={handleDownloadTemplate}>
            Download Template
          </Button>
          <Button variant="contained" startIcon={<UploadFile />} onClick={() => inputRef.current?.click()}>
            Choose File
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            hidden
            onChange={onFileChange}
          />
          {fileName && <Typography variant="body2" color="text.secondary">{fileName}</Typography>}
        </Box>

        <Typography variant="caption" color="text.secondary">
          Expected columns: {columns.map((c) => c.label + (c.required ? '*' : '')).join(', ')}. Rows with errors are skipped on import.
        </Typography>

        {rows.length > 0 && (
          <>
            <Box sx={{ display: 'flex', gap: 1, my: 2, flexWrap: 'wrap' }}>
              <Chip color="success" variant="outlined" label={`${validRows.length} valid`} />
              <Chip color={errorCount ? 'error' : 'default'} variant="outlined" label={`${errorCount} with errors`} />
              <Chip variant="outlined" label={`${rows.length} total`} />
            </Box>

            <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: 360 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Status</TableCell>
                    {columns.map((c) => <TableCell key={c.key}>{c.label}</TableCell>)}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row, i) => (
                    <TableRow key={i} hover>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {row.errors.length === 0 ? (
                          <Chip icon={<CheckCircle />} color="success" size="small" label="Valid" />
                        ) : (
                          <Chip
                            icon={<ErrorOutline />}
                            color="error"
                            size="small"
                            label={row.errors.join('; ')}
                            sx={{ maxWidth: 260, '& .MuiChip-label': { whiteSpace: 'normal' } }}
                          />
                        )}
                      </TableCell>
                      {columns.map((c) => <TableCell key={c.key}>{row.values[c.key] || '—'}</TableCell>)}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}

        {rows.length === 0 && (
          <Alert severity="info" sx={{ mt: 2 }}>
            Download the template, fill in your {title.toLowerCase()}, then upload it here to preview and import.
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleClose}>Cancel</Button>
        <Button variant="contained" onClick={handleImport} disabled={validRows.length === 0}>
          Import {validRows.length > 0 ? `${validRows.length} ` : ''}{title}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BulkUploadDialog;
