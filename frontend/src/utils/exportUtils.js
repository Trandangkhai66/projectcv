// PDF and document export utilities

export const exportToPDF = (meta, sections, template, templateData) => {
  const html = generateHTMLForPrint(meta, sections, template, templateData);
  const printWindow = window.open('', '', 'width=1000,height=800');
  
  if (!printWindow) {
    alert('Please disable popup blocker to export PDF');
    return;
  }
  
  printWindow.document.write(html);
  printWindow.document.close();
  
  // Wait for content to load, then print
  setTimeout(() => {
    printWindow.print();
  }, 250);
};

export const exportToDocx = (meta, sections) => {
  let text = meta.name + '\n';
  text += meta.title + '\n';
  text += '\n---\n\n';
  
  sections.forEach(s => {
    text += s.title.toUpperCase() + '\n';
    text += '='.repeat(s.title.length) + '\n';
    text += s.content + '\n\n';
  });
  
  const blob = new Blob([text], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  });
  
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${meta.name || 'CV'}_${new Date().toISOString().split('T')[0]}.docx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

export const generateHTMLForPrint = (meta, sections, template, templateData) => {
  const primaryColor = templateData.colors[0];
  const secondaryColor = templateData.colors[1];
  const fontFamily = templateData.font;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>${meta.name} - CV</title>
      <style>
        @media print {
          body { margin: 0; padding: 0; }
          .page-break { page-break-after: always; }
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: '${fontFamily}', Arial, sans-serif;
          color: #333;
          line-height: 1.6;
          background: white;
        }
        
        .container {
          max-width: 8.5in;
          height: 11in;
          margin: 20px auto;
          padding: 0.5in;
          background: white;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        
        .header {
          border-bottom: 3px solid ${primaryColor};
          padding-bottom: 15px;
          margin-bottom: 20px;
        }
        
        .header h1 {
          color: ${primaryColor};
          font-size: 28px;
          margin: 0 0 5px 0;
          font-weight: bold;
        }
        
        .header .subtitle {
          color: ${secondaryColor};
          font-size: 14px;
          font-style: italic;
        }
        
        .section {
          margin-bottom: 20px;
        }
        
        .section h2 {
          color: ${primaryColor};
          font-size: 14px;
          font-weight: bold;
          text-transform: uppercase;
          border-bottom: 2px solid ${primaryColor};
          padding-bottom: 5px;
          margin: 15px 0 10px 0;
        }
        
        .section-content {
          font-size: 11px;
          color: #444;
          white-space: pre-wrap;
          word-wrap: break-word;
        }
        
        .section h3 {
          color: ${secondaryColor};
          font-size: 12px;
          margin: 8px 0 3px 0;
          font-weight: bold;
        }
        
        .section p {
          margin: 4px 0;
          font-size: 11px;
        }
        
        @media print {
          .container {
            box-shadow: none;
            margin: 0;
            padding: 0.5in;
            max-width: 100%;
            height: auto;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${escapeHtml(meta.name)}</h1>
          ${meta.title ? `<div class="subtitle">${escapeHtml(meta.title)}</div>` : ''}
        </div>
        
        ${sections.map(s => `
          <div class="section">
            <h2>${escapeHtml(s.title)}</h2>
            <div class="section-content">${escapeHtml(s.content)}</div>
          </div>
        `).join('')}
      </div>
    </body>
    </html>
  `;
};

function escapeHtml(text) {
  if (!text) return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
