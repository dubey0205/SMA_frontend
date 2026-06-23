/**
 * Excel/PDF helpers. The heavy libraries (xlsx, jspdf) are imported dynamically
 * so they are code-split out of the initial bundle and only fetched when a user
 * actually uploads or exports.
 */

/** Read the first sheet of an .xlsx/.csv file into trimmed string rows keyed by header. */
export async function parseExcelFile(file: File): Promise<Record<string, string>[]> {
  const XLSX = await import('xlsx');
  const data = await file.arrayBuffer();
  const workbook = XLSX.read(data, { type: 'array' });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  if (!sheet) return [];
  const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });
  return json.map((row) => {
    const out: Record<string, string> = {};
    Object.keys(row).forEach((key) => {
      out[key.trim()] = String(row[key] ?? '').trim();
    });
    return out;
  });
}

/** Write rows (array of objects) to an .xlsx download. */
export async function downloadExcel(filename: string, rows: Record<string, unknown>[], sheetName = 'Sheet1') {
  const XLSX = await import('xlsx');
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, filename);
}

/** Download an .xlsx template with the given headers (in order) and optional sample rows. */
export async function downloadTemplate(filename: string, headers: string[], sampleRows: Record<string, string>[] = []) {
  const XLSX = await import('xlsx');
  const rows = sampleRows.length ? sampleRows : [Object.fromEntries(headers.map((h) => [h, '']))];
  const ws = XLSX.utils.json_to_sheet(rows, { header: headers });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Template');
  XLSX.writeFile(wb, filename);
}

export interface PdfColumn {
  header: string;
  dataKey: string;
}

/** Render a titled table to a PDF download. */
export async function exportPdf(
  filename: string,
  title: string,
  columns: PdfColumn[],
  rows: Record<string, unknown>[],
  subtitle?: string,
) {
  const { jsPDF } = await import('jspdf');
  const autoTable = (await import('jspdf-autotable')).default;
  const doc = new jsPDF({ orientation: columns.length > 6 ? 'landscape' : 'portrait' });
  doc.setFontSize(16);
  doc.text(title, 14, 18);
  let startY = 26;
  if (subtitle) {
    doc.setFontSize(10);
    doc.setTextColor(120);
    doc.text(subtitle, 14, 25);
    doc.setTextColor(0);
    startY = 32;
  }
  autoTable(doc, {
    startY,
    head: [columns.map((c) => c.header)],
    body: rows.map((r) => columns.map((c) => String(r[c.dataKey] ?? ''))),
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fillColor: [11, 95, 176] },
    alternateRowStyles: { fillColor: [244, 247, 251] },
  });
  doc.save(filename);
}
