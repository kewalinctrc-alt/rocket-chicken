
export const downloadCSV = (data: any[], filename: string) => {
  if (!data || !data.length) return;

  // Get headers from the first object
  const headers = Object.keys(data[0]);

  // Create CSV rows
  const csvRows = [
    headers.join(','), // Header row
    ...data.map(row => {
      return headers.map(fieldName => {
        // Handle null/undefined, convert to string, escape quotes
        const val = row[fieldName] === null || row[fieldName] === undefined ? '' : row[fieldName];
        const stringVal = String(val);
        const escaped = stringVal.replace(/"/g, '""');
        return `"${escaped}"`;
      }).join(',');
    })
  ];

  // Add BOM for Excel compatibility with UTF-8
  const csvContent = "\uFEFF" + csvRows.join('\n'); 
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
