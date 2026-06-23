import React, { useMemo, useState } from 'react';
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
} from '@mui/material';
import { Add, Edit, Delete, Search } from '@mui/icons-material';
import { toast } from 'react-hot-toast';

const COLORS = {
  primary: '#0B5FB0',
  dark: '#0A2E52',
  gold: '#CA8A04',
  green: '#16A34A',
  red: '#DC2626',
};

const CATEGORIES = ['Science', 'Maths', 'Literature', 'History', 'Reference'] as const;

interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  available: number;
}

interface IssuedBook {
  id: string;
  bookId: string;
  bookTitle: string;
  student: string;
  issueDate: string;
  dueDate: string;
  status: 'Issued' | 'Returned';
}

interface Fine {
  id: string;
  student: string;
  book: string;
  daysOverdue: number;
  amount: number;
  status: 'Paid' | 'Unpaid';
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const initialBooks: Book[] = [
  { id: '1', title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '978-0553380163', category: 'Science', totalCopies: 12, available: 5 },
  { id: '2', title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0061120084', category: 'Literature', totalCopies: 8, available: 3 },
  { id: '3', title: 'Calculus Made Easy', author: 'Silvanus P. Thompson', isbn: '978-0312185480', category: 'Maths', totalCopies: 10, available: 0 },
  { id: '4', title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '978-0062316097', category: 'History', totalCopies: 15, available: 9 },
  { id: '5', title: 'Oxford English Dictionary', author: 'Oxford Press', isbn: '978-0199571123', category: 'Reference', totalCopies: 4, available: 4 },
];

const initialIssued: IssuedBook[] = [
  { id: 'i1', bookId: '1', bookTitle: 'A Brief History of Time', student: 'Emma Johnson', issueDate: '2026-06-18', dueDate: '2026-07-02', status: 'Issued' },
  { id: 'i2', bookId: '3', bookTitle: 'Calculus Made Easy', student: 'Mia Chen', issueDate: '2026-05-30', dueDate: '2026-06-13', status: 'Issued' },
];

const initialFines: Fine[] = [
  { id: 'f1', student: 'Mia Chen', book: 'Calculus Made Easy', daysOverdue: 9, amount: 4.5, status: 'Unpaid' },
  { id: 'f2', student: 'Noah Smith', book: 'The Hobbit', daysOverdue: 3, amount: 1.5, status: 'Unpaid' },
  { id: 'f3', student: 'Ava Lee', book: 'Physics Vol. 1', daysOverdue: 12, amount: 6.0, status: 'Paid' },
];

const emptyForm = {
  title: '',
  author: '',
  isbn: '',
  category: CATEGORIES[0] as string,
  totalCopies: '',
  available: '',
};

const LibraryManagement: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);

  // ----- Books -----
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [searchTerm, setSearchTerm] = useState('');
  const [bookDialogOpen, setBookDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [form, setForm] = useState(emptyForm);

  // ----- Issue / Return -----
  const [issued, setIssued] = useState<IssuedBook[]>(initialIssued);
  const [issueForm, setIssueForm] = useState({ bookId: '', student: '', dueDate: '' });

  // ----- Fines -----
  const [fines, setFines] = useState<Fine[]>(initialFines);

  const handleTabChange = (_e: React.SyntheticEvent, newValue: number) => setTabValue(newValue);

  // ----- Books handlers -----
  const filteredBooks = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return books.filter(
      (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
  }, [books, searchTerm]);

  const openAddBook = () => {
    setEditingBook(null);
    setForm(emptyForm);
    setBookDialogOpen(true);
  };

  const openEditBook = (book: Book) => {
    setEditingBook(book);
    setForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      totalCopies: String(book.totalCopies),
      available: String(book.available),
    });
    setBookDialogOpen(true);
  };

  const handleDeleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
    toast.success('Book deleted successfully');
  };

  const handleSaveBook = () => {
    if (!form.title.trim() || !form.author.trim() || !form.isbn.trim()) {
      toast.error('Title, author and ISBN are required');
      return;
    }
    const total = Number(form.totalCopies);
    const avail = Number(form.available);
    if (!form.totalCopies || Number.isNaN(total) || total < 0) {
      toast.error('Enter a valid number of total copies');
      return;
    }
    if (!form.available || Number.isNaN(avail) || avail < 0 || avail > total) {
      toast.error('Available copies must be between 0 and total copies');
      return;
    }

    if (editingBook) {
      setBooks((prev) =>
        prev.map((b) =>
          b.id === editingBook.id
            ? { ...b, title: form.title.trim(), author: form.author.trim(), isbn: form.isbn.trim(), category: form.category, totalCopies: total, available: avail }
            : b
        )
      );
      toast.success('Book updated successfully');
    } else {
      const newBook: Book = {
        id: Date.now().toString(),
        title: form.title.trim(),
        author: form.author.trim(),
        isbn: form.isbn.trim(),
        category: form.category,
        totalCopies: total,
        available: avail,
      };
      setBooks((prev) => [...prev, newBook]);
      toast.success('Book added successfully');
    }
    setBookDialogOpen(false);
  };

  // ----- Issue / Return handlers -----
  const handleIssueBook = () => {
    if (!issueForm.bookId || !issueForm.student.trim() || !issueForm.dueDate) {
      toast.error('Select a book, enter the student name and a due date');
      return;
    }
    const book = books.find((b) => b.id === issueForm.bookId);
    if (!book) {
      toast.error('Selected book not found');
      return;
    }
    if (book.available <= 0) {
      toast.error('No copies available for this book');
      return;
    }

    const newIssue: IssuedBook = {
      id: `i${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      student: issueForm.student.trim(),
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: issueForm.dueDate,
      status: 'Issued',
    };
    setIssued((prev) => [...prev, newIssue]);
    setBooks((prev) => prev.map((b) => (b.id === book.id ? { ...b, available: b.available - 1 } : b)));
    setIssueForm({ bookId: '', student: '', dueDate: '' });
    toast.success(`"${book.title}" issued to ${newIssue.student}`);
  };

  const handleReturnBook = (issue: IssuedBook) => {
    setIssued((prev) => prev.filter((i) => i.id !== issue.id));
    setBooks((prev) =>
      prev.map((b) => (b.id === issue.bookId ? { ...b, available: Math.min(b.totalCopies, b.available + 1) } : b))
    );
    toast.success(`"${issue.bookTitle}" returned by ${issue.student}`);
  };

  // ----- Fines handlers -----
  const totalOutstanding = useMemo(
    () => fines.filter((f) => f.status === 'Unpaid').reduce((sum, f) => sum + f.amount, 0),
    [fines]
  );

  const handleMarkPaid = (fine: Fine) => {
    setFines((prev) => prev.map((f) => (f.id === fine.id ? { ...f, status: 'Paid' } : f)));
    toast.success(`Fine for ${fine.student} marked as paid`);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Library Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage the book catalogue, issue and return books, and track fines.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="library management tabs">
              <Tab label="Books" />
              <Tab label="Issue / Return" />
              <Tab label="Fines" />
            </Tabs>
          </Box>

          {/* ---------- Books ---------- */}
          <TabPanel value={tabValue} index={0}>
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                mb: 3,
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'stretch', sm: 'center' },
              }}
            >
              <TextField
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> }}
                sx={{ flexGrow: 1, minWidth: { xs: '100%', sm: 200 } }}
              />
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={openAddBook}
                sx={{ px: 3, bgcolor: COLORS.primary, minWidth: { xs: '100%', sm: 'auto' } }}
              >
                Add Book
              </Button>
            </Box>

            {filteredBooks.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
                <Typography variant="h6" gutterBottom>
                  No books found
                </Typography>
                <Typography variant="body2">
                  Try adjusting your search or add a new book to the catalogue.
                </Typography>
              </Box>
            ) : (
              <TableContainer component={Paper} sx={{ maxHeight: 600, overflowX: 'auto' }}>
                <Table stickyHeader sx={{ minWidth: 800 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Title</TableCell>
                      <TableCell>Author</TableCell>
                      <TableCell>ISBN</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell align="center">Total Copies</TableCell>
                      <TableCell align="center">Available</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredBooks.map((book) => (
                      <TableRow key={book.id} hover>
                        <TableCell>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {book.title}
                          </Typography>
                        </TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell>{book.isbn}</TableCell>
                        <TableCell>
                          <Chip label={book.category} size="small" variant="outlined" />
                        </TableCell>
                        <TableCell align="center">{book.totalCopies}</TableCell>
                        <TableCell align="center">
                          <Chip
                            label={book.available}
                            size="small"
                            color={book.available > 0 ? 'success' : 'error'}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <IconButton size="small" onClick={() => openEditBook(book)}>
                            <Edit />
                          </IconButton>
                          <IconButton size="small" color="error" onClick={() => handleDeleteBook(book.id)}>
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ---------- Issue / Return ---------- */}
          <TabPanel value={tabValue} index={1}>
            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Issue a Book
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '2fr 2fr 2fr auto' },
                    gap: 2,
                    alignItems: 'center',
                  }}
                >
                  <FormControl fullWidth>
                    <InputLabel>Book</InputLabel>
                    <Select
                      label="Book"
                      value={issueForm.bookId}
                      onChange={(e) => setIssueForm((p) => ({ ...p, bookId: e.target.value }))}
                    >
                      {books.map((b) => (
                        <MenuItem key={b.id} value={b.id} disabled={b.available <= 0}>
                          {b.title} {b.available <= 0 ? '(unavailable)' : `(${b.available} avail.)`}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <TextField
                    fullWidth
                    label="Student Name"
                    value={issueForm.student}
                    onChange={(e) => setIssueForm((p) => ({ ...p, student: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Due Date"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    value={issueForm.dueDate}
                    onChange={(e) => setIssueForm((p) => ({ ...p, dueDate: e.target.value }))}
                  />
                  <Button
                    variant="contained"
                    onClick={handleIssueBook}
                    sx={{ bgcolor: COLORS.primary, py: 1.5, minWidth: { xs: '100%', md: 120 } }}
                  >
                    Issue
                  </Button>
                </Box>
              </CardContent>
            </Card>

            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Currently Issued
            </Typography>
            {issued.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
                <Typography variant="body2">No books are currently issued.</Typography>
              </Box>
            ) : (
              <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 700 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Book</TableCell>
                      <TableCell>Student</TableCell>
                      <TableCell>Issue Date</TableCell>
                      <TableCell>Due Date</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {issued.map((row) => {
                      const overdue = new Date(row.dueDate).getTime() < Date.now();
                      return (
                        <TableRow key={row.id} hover>
                          <TableCell>
                            <Typography variant="subtitle2" fontWeight={600}>
                              {row.bookTitle}
                            </Typography>
                          </TableCell>
                          <TableCell>{row.student}</TableCell>
                          <TableCell>{new Date(row.issueDate).toLocaleDateString()}</TableCell>
                          <TableCell>{new Date(row.dueDate).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Chip
                              label={overdue ? 'Overdue' : 'Issued'}
                              size="small"
                              color={overdue ? 'error' : 'primary'}
                            />
                          </TableCell>
                          <TableCell align="right">
                            <Button
                              variant="outlined"
                              size="small"
                              color="success"
                              onClick={() => handleReturnBook(row)}
                            >
                              Return
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ---------- Fines ---------- */}
          <TabPanel value={tabValue} index={2}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
                flexWrap: 'wrap',
                gap: 1,
              }}
            >
              <Typography variant="h6" fontWeight="bold">
                Fines
              </Typography>
              <Chip
                label={`Total Outstanding: $${totalOutstanding.toFixed(2)}`}
                sx={{ bgcolor: COLORS.gold, color: '#fff', fontWeight: 700 }}
              />
            </Box>

            {fines.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
                <Typography variant="body2">No fines on record.</Typography>
              </Box>
            ) : (
              <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 700 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Student</TableCell>
                      <TableCell>Book</TableCell>
                      <TableCell align="center">Days Overdue</TableCell>
                      <TableCell align="right">Fine Amount</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {fines.map((fine) => (
                      <TableRow key={fine.id} hover>
                        <TableCell>{fine.student}</TableCell>
                        <TableCell>{fine.book}</TableCell>
                        <TableCell align="center">{fine.daysOverdue}</TableCell>
                        <TableCell align="right">${fine.amount.toFixed(2)}</TableCell>
                        <TableCell>
                          <Chip
                            label={fine.status}
                            size="small"
                            color={fine.status === 'Paid' ? 'success' : 'error'}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Button
                            variant="outlined"
                            size="small"
                            color="success"
                            disabled={fine.status === 'Paid'}
                            onClick={() => handleMarkPaid(fine)}
                          >
                            Mark Paid
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>
        </CardContent>
      </Card>

      {/* Add / Edit Book Dialog */}
      <Dialog open={bookDialogOpen} onClose={() => setBookDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1 }}>
            <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Author"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="ISBN"
                value={form.isbn}
                onChange={(e) => setForm({ ...form, isbn: e.target.value })}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  label="Category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {CATEGORIES.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Total Copies"
                type="number"
                value={form.totalCopies}
                onChange={(e) => setForm({ ...form, totalCopies: e.target.value })}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Available"
                type="number"
                value={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.value })}
                required
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBookDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveBook} sx={{ bgcolor: COLORS.primary }}>
            {editingBook ? 'Update' : 'Add'} Book
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LibraryManagement;
