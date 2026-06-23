import React, { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Stack,
  Divider,
} from '@mui/material';
import {
  Add,
  Search,
  Visibility,
  Download,
  Description,
  CalendarToday,
  Class as ClassIcon,
  MenuBook,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { exportPdf } from '../../utils/exporters';

interface Paper {
  id: string;
  title: string;
  class: string;
  subject: string;
  academicYear: string;
  uploadedOn: string;
  fileSizeLabel: string;
}

const CLASS_OPTIONS = ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
const SUBJECT_OPTIONS = ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science', 'Physics', 'Chemistry'];
const YEAR_OPTIONS = ['2021-22', '2022-23', '2023-24', '2024-25'];

const INITIAL_PAPERS: Paper[] = [
  { id: '1', title: 'Mathematics Final Examination', class: 'Grade 10', subject: 'Mathematics', academicYear: '2023-24', uploadedOn: '2024-04-12', fileSizeLabel: '2.4 MB' },
  { id: '2', title: 'Science Half-Yearly Paper', class: 'Grade 9', subject: 'Science', academicYear: '2023-24', uploadedOn: '2023-11-05', fileSizeLabel: '1.8 MB' },
  { id: '3', title: 'English Annual Examination', class: 'Grade 8', subject: 'English', academicYear: '2022-23', uploadedOn: '2023-03-22', fileSizeLabel: '1.1 MB' },
  { id: '4', title: 'Physics Board Question Paper', class: 'Grade 12', subject: 'Physics', academicYear: '2023-24', uploadedOn: '2024-03-15', fileSizeLabel: '3.2 MB' },
  { id: '5', title: 'Chemistry Pre-Board Paper', class: 'Grade 12', subject: 'Chemistry', academicYear: '2022-23', uploadedOn: '2023-01-18', fileSizeLabel: '2.9 MB' },
  { id: '6', title: 'Social Studies Final Paper', class: 'Grade 7', subject: 'Social Studies', academicYear: '2024-25', uploadedOn: '2025-04-02', fileSizeLabel: '1.5 MB' },
  { id: '7', title: 'Computer Science Practical Paper', class: 'Grade 11', subject: 'Computer Science', academicYear: '2023-24', uploadedOn: '2024-02-28', fileSizeLabel: '0.9 MB' },
  { id: '8', title: 'Mathematics Unit Test', class: 'Grade 6', subject: 'Mathematics', academicYear: '2024-25', uploadedOn: '2024-09-10', fileSizeLabel: '0.6 MB' },
  { id: '9', title: 'Science Annual Examination', class: 'Grade 10', subject: 'Science', academicYear: '2021-22', uploadedOn: '2022-04-19', fileSizeLabel: '2.1 MB' },
  { id: '10', title: 'English Half-Yearly Paper', class: 'Grade 9', subject: 'English', academicYear: '2024-25', uploadedOn: '2024-11-12', fileSizeLabel: '1.3 MB' },
];

const PYQManagement: React.FC = () => {
  const { user } = useAuth();
  const canUpload = user?.role === UserRole.ADMIN || user?.role === UserRole.TEACHER;

  const [papers, setPapers] = useState<Paper[]>(INITIAL_PAPERS);

  // Filters
  const [filterClass, setFilterClass] = useState('all');
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterYear, setFilterYear] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Dialogs
  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewPaper, setPreviewPaper] = useState<Paper | null>(null);

  // Upload form
  const [form, setForm] = useState({
    title: '',
    class: '',
    subject: '',
    academicYear: '',
    fileName: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const filteredPapers = useMemo(
    () =>
      papers.filter((paper) => {
        const matchesClass = filterClass === 'all' || paper.class === filterClass;
        const matchesSubject = filterSubject === 'all' || paper.subject === filterSubject;
        const matchesYear = filterYear === 'all' || paper.academicYear === filterYear;
        const matchesSearch = paper.title.toLowerCase().includes(searchTerm.trim().toLowerCase());
        return matchesClass && matchesSubject && matchesYear && matchesSearch;
      }),
    [papers, filterClass, filterSubject, filterYear, searchTerm]
  );

  const resetForm = () => {
    setForm({ title: '', class: '', subject: '', academicYear: '', fileName: '' });
    setErrors({});
  };

  const handleOpenUpload = () => {
    resetForm();
    setUploadOpen(true);
  };

  const handleCloseUpload = () => {
    setUploadOpen(false);
    resetForm();
  };

  const handleSaveUpload = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.title.trim()) nextErrors.title = 'Title is required';
    if (!form.class) nextErrors.class = 'Class is required';
    if (!form.subject) nextErrors.subject = 'Subject is required';
    if (!form.academicYear) nextErrors.academicYear = 'Academic year is required';
    if (!form.fileName) nextErrors.fileName = 'Please choose a file';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const newPaper: Paper = {
      id: Date.now().toString(),
      title: form.title.trim(),
      class: form.class,
      subject: form.subject,
      academicYear: form.academicYear,
      uploadedOn: new Date().toISOString().split('T')[0],
      fileSizeLabel: `${(Math.random() * 3 + 0.5).toFixed(1)} MB`,
    };

    setPapers((prev) => [newPaper, ...prev]);
    toast.success('Paper uploaded');
    handleCloseUpload();
  };

  const handleDownload = async (paper: Paper) => {
    await exportPdf(
      `${paper.title}.pdf`,
      paper.title,
      [
        { header: 'Field', dataKey: 'field' },
        { header: 'Value', dataKey: 'value' },
      ],
      [
        { field: 'Class', value: paper.class },
        { field: 'Subject', value: paper.subject },
        { field: 'Academic Year', value: paper.academicYear },
      ],
      'VidyaHive — Previous Year Question Paper'
    );
    toast.success('Downloaded');
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Previous Year Question Papers
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Browse, preview and download previous year question papers across classes and subjects.
          </Typography>
        </Box>
        {canUpload && (
          <Button variant="contained" startIcon={<Add />} onClick={handleOpenUpload} sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' } }}>
            Upload Paper
          </Button>
        )}
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'stretch', md: 'center' },
            }}
          >
            <FormControl size="small" sx={{ minWidth: { xs: '100%', md: 150 } }}>
              <InputLabel>Class</InputLabel>
              <Select label="Class" value={filterClass} onChange={(e) => setFilterClass(e.target.value)}>
                <MenuItem value="all">All Classes</MenuItem>
                {CLASS_OPTIONS.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: { xs: '100%', md: 170 } }}>
              <InputLabel>Subject</InputLabel>
              <Select label="Subject" value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
                <MenuItem value="all">All Subjects</MenuItem>
                {SUBJECT_OPTIONS.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: { xs: '100%', md: 150 } }}>
              <InputLabel>Academic Year</InputLabel>
              <Select label="Academic Year" value={filterYear} onChange={(e) => setFilterYear(e.target.value)}>
                <MenuItem value="all">All Years</MenuItem>
                {YEAR_OPTIONS.map((y) => (
                  <MenuItem key={y} value={y}>
                    {y}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              size="small"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> }}
              sx={{ flexGrow: 1, minWidth: { xs: '100%', md: 200 } }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Cards grid / empty state */}
      {filteredPapers.length === 0 ? (
        <Card>
          <CardContent>
            <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
              <Description sx={{ fontSize: 56, mb: 1, opacity: 0.5 }} />
              <Typography variant="h6" gutterBottom>
                No question papers found
              </Typography>
              <Typography variant="body2">Try adjusting your filters or search term.</Typography>
            </Box>
          </CardContent>
        </Card>
      ) : (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5 }}>
          {filteredPapers.map((paper) => (
            <Box key={paper.id} sx={{ flex: '1 1 320px', minWidth: 0, maxWidth: { xs: '100%', sm: 420 } }}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 2 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                        color: 'primary.main',
                      }}
                    >
                      <Description />
                    </Box>
                    <Typography variant="subtitle1" fontWeight={700} sx={{ lineHeight: 1.3 }}>
                      {paper.title}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                    <Chip size="small" icon={<ClassIcon />} label={paper.class} />
                    <Chip size="small" icon={<MenuBook />} label={paper.subject} variant="outlined" />
                    <Chip size="small" icon={<CalendarToday />} label={paper.academicYear} variant="outlined" />
                  </Stack>

                  <Divider sx={{ mb: 1.5 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', color: 'text.secondary' }}>
                    <Typography variant="caption">Uploaded {new Date(paper.uploadedOn).toLocaleDateString()}</Typography>
                    <Typography variant="caption">{paper.fileSizeLabel}</Typography>
                  </Box>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2, pt: 0, gap: 1 }}>
                  <Button size="small" startIcon={<Visibility />} onClick={() => setPreviewPaper(paper)}>
                    Preview
                  </Button>
                  <Button size="small" variant="contained" startIcon={<Download />} onClick={() => handleDownload(paper)}>
                    Download
                  </Button>
                </CardActions>
              </Card>
            </Box>
          ))}
        </Box>
      )}

      {/* Upload dialog */}
      {canUpload && (
        <Dialog open={uploadOpen} onClose={handleCloseUpload} maxWidth="sm" fullWidth>
          <DialogTitle>Upload Question Paper</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2} sx={{ mt: 0.5 }}>
              <TextField
                label="Title"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                required
                fullWidth
                error={Boolean(errors.title)}
                helperText={errors.title}
              />
              <FormControl fullWidth required error={Boolean(errors.class)}>
                <InputLabel>Class</InputLabel>
                <Select label="Class" value={form.class} onChange={(e) => setForm((p) => ({ ...p, class: e.target.value }))}>
                  {CLASS_OPTIONS.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </Select>
                {errors.class && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                    {errors.class}
                  </Typography>
                )}
              </FormControl>
              <FormControl fullWidth required error={Boolean(errors.subject)}>
                <InputLabel>Subject</InputLabel>
                <Select label="Subject" value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}>
                  {SUBJECT_OPTIONS.map((s) => (
                    <MenuItem key={s} value={s}>
                      {s}
                    </MenuItem>
                  ))}
                </Select>
                {errors.subject && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                    {errors.subject}
                  </Typography>
                )}
              </FormControl>
              <FormControl fullWidth required error={Boolean(errors.academicYear)}>
                <InputLabel>Academic Year</InputLabel>
                <Select
                  label="Academic Year"
                  value={form.academicYear}
                  onChange={(e) => setForm((p) => ({ ...p, academicYear: e.target.value }))}
                >
                  {YEAR_OPTIONS.map((y) => (
                    <MenuItem key={y} value={y}>
                      {y}
                    </MenuItem>
                  ))}
                </Select>
                {errors.academicYear && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                    {errors.academicYear}
                  </Typography>
                )}
              </FormControl>
              <Box>
                <Button variant="outlined" component="label" startIcon={<Description />} fullWidth>
                  {form.fileName || 'Choose File'}
                  <input
                    type="file"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setForm((p) => ({ ...p, fileName: file.name }));
                        setErrors((prev) => ({ ...prev, fileName: '' }));
                      }
                    }}
                  />
                </Button>
                {errors.fileName && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75, display: 'block' }}>
                    {errors.fileName}
                  </Typography>
                )}
              </Box>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseUpload}>Cancel</Button>
            <Button variant="contained" onClick={handleSaveUpload}>
              Upload
            </Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Preview dialog */}
      <Dialog open={Boolean(previewPaper)} onClose={() => setPreviewPaper(null)} maxWidth="sm" fullWidth>
        <DialogTitle>{previewPaper?.title}</DialogTitle>
        <DialogContent dividers>
          {previewPaper && (
            <>
              <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Chip size="small" icon={<ClassIcon />} label={previewPaper.class} />
                <Chip size="small" icon={<MenuBook />} label={previewPaper.subject} variant="outlined" />
                <Chip size="small" icon={<CalendarToday />} label={previewPaper.academicYear} variant="outlined" />
              </Stack>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', color: 'text.secondary', mb: 2 }}>
                <Typography variant="body2">Uploaded {new Date(previewPaper.uploadedOn).toLocaleDateString()}</Typography>
                <Typography variant="body2">{previewPaper.fileSizeLabel}</Typography>
              </Box>
              <Box
                sx={{
                  border: '1px dashed',
                  borderColor: 'divider',
                  borderRadius: 2,
                  py: 8,
                  textAlign: 'center',
                  color: 'text.secondary',
                  bgcolor: (theme) => alpha(theme.palette.text.primary, 0.02),
                }}
              >
                <Description sx={{ fontSize: 64, opacity: 0.5, mb: 1 }} />
                <Typography variant="body1" fontWeight={600}>
                  Preview not available in demo
                </Typography>
                <Typography variant="body2">Download the paper to view its full contents.</Typography>
              </Box>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPreviewPaper(null)}>Close</Button>
          {previewPaper && (
            <Button variant="contained" startIcon={<Download />} onClick={() => handleDownload(previewPaper)}>
              Download
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PYQManagement;
