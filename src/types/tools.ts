export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  path: string;
  category: 'video' | 'pdf';
  subcategory?: 'organize' | 'optimize' | 'convert' | 'edit' | 'security' | 'ai';
}

export const tools: Tool[] = [
  {
    id: 'video-downloader',
    name: 'Video Downloader',
    description: 'Download videos from any supported platform',
    icon: 'Download',
    path: '/video-downloader',
    category: 'video'
  },
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    description: 'Combine PDFs in the order you want with the easiest PDF merger available',
    icon: 'FileStack',
    path: '/merge-pdf',
    category: 'pdf',
    subcategory: 'organize'
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    description: 'Separate one page or a whole set for easy conversion into independent PDF files',
    icon: 'FileMinus',
    path: '/split-pdf',
    category: 'pdf',
    subcategory: 'organize'
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    description: 'Reduce file size while optimizing for maximal PDF quality',
    icon: 'FileArchive',
    path: '/compress-pdf',
    category: 'pdf',
    subcategory: 'optimize'
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents',
    icon: 'FileText',
    path: '/pdf-to-word',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'pdf-to-powerpoint',
    name: 'PDF to PowerPoint',
    description: 'Turn your PDF files into easy to edit PPT and PPTX slideshows',
    icon: 'Presentation',
    path: '/pdf-to-powerpoint',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'pdf-to-excel',
    name: 'PDF to Excel',
    description: 'Pull data straight from PDFs into Excel spreadsheets in a few short seconds',
    icon: 'Table',
    path: '/pdf-to-excel',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    description: 'Make DOC and DOCX files easy to read by converting them to PDF',
    icon: 'FileType',
    path: '/word-to-pdf',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'powerpoint-to-pdf',
    name: 'PowerPoint to PDF',
    description: 'Make PPT and PPTX slideshows easy to view by converting them to PDF',
    icon: 'FileSliders',
    path: '/powerpoint-to-pdf',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    description: 'Make EXCEL spreadsheets easy to read by converting them to PDF',
    icon: 'FileSpreadsheet',
    path: '/excel-to-pdf',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'edit-pdf',
    name: 'Edit PDF',
    description: 'Add text, images, shapes or freehand annotations to a PDF document',
    icon: 'FileEdit',
    path: '/edit-pdf',
    category: 'pdf',
    subcategory: 'edit'
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description: 'Convert each PDF page into a JPG or extract all images contained in a PDF',
    icon: 'FileImage',
    path: '/pdf-to-jpg',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    description: 'Convert JPG images to PDF in seconds. Easily adjust orientation and margins',
    icon: 'Image',
    path: '/jpg-to-pdf',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'sign-pdf',
    name: 'Sign PDF',
    description: 'Sign yourself or request electronic signatures from others',
    icon: 'FileSignature',
    path: '/sign-pdf',
    category: 'pdf',
    subcategory: 'edit'
  },
  {
    id: 'watermark-pdf',
    name: 'Watermark PDF',
    description: 'Stamp an image or text over your PDF in seconds',
    icon: 'Stamp',
    path: '/watermark-pdf',
    category: 'pdf',
    subcategory: 'edit'
  },
  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!',
    icon: 'RotateCw',
    path: '/rotate-pdf',
    category: 'pdf',
    subcategory: 'organize'
  },
  {
    id: 'html-to-pdf',
    name: 'HTML to PDF',
    description: 'Convert webpages in HTML to PDF. Copy and paste the URL of the page you want',
    icon: 'Code',
    path: '/html-to-pdf',
    category: 'pdf',
    subcategory: 'convert'
  },
  {
    id: 'unlock-pdf',
    name: 'Unlock PDF',
    description: 'Remove PDF password security, giving you the freedom to use your PDFs as you want',
    icon: 'Unlock',
    path: '/unlock-pdf',
    category: 'pdf',
    subcategory: 'security'
  },
  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    description: 'Protect PDF files with a password. Encrypt PDF documents to prevent unauthorized access',
    icon: 'Lock',
    path: '/protect-pdf',
    category: 'pdf',
    subcategory: 'security'
  },
  {
    id: 'organize-pdf',
    name: 'Organize PDF',
    description: 'Sort pages of your PDF file however you like. Delete or add pages at your convenience',
    icon: 'FolderTree',
    path: '/organize-pdf',
    category: 'pdf',
    subcategory: 'organize'
  },
  {
    id: 'pdf-to-pdfa',
    name: 'PDF to PDF/A',
    description: 'Transform your PDF to PDF/A, the ISO-standardized version of PDF for long-term archiving',
    icon: 'FileCheck',
    path: '/pdf-to-pdfa',
    category: 'pdf',
    subcategory: 'optimize'
  },
  {
    id: 'repair-pdf',
    name: 'Repair PDF',
    description: 'Repair a damaged PDF and recover data from corrupt PDF. Fix PDF files with our Repair tool',
    icon: 'Wrench',
    path: '/repair-pdf',
    category: 'pdf',
    subcategory: 'optimize'
  },
  {
    id: 'page-numbers',
    name: 'Page Numbers',
    description: 'Add page numbers into PDFs with ease. Choose your positions, dimensions, typography',
    icon: 'Hash',
    path: '/page-numbers',
    category: 'pdf',
    subcategory: 'edit'
  },
  {
    id: 'scan-to-pdf',
    name: 'Scan to PDF',
    description: 'Capture document scans from your mobile device and send them instantly to your browser',
    icon: 'Scan',
    path: '/scan-to-pdf',
    category: 'pdf',
    subcategory: 'ai'
  },
  {
    id: 'ocr-pdf',
    name: 'OCR PDF',
    description: 'Easily convert scanned PDF into searchable and selectable documents',
    icon: 'ScanText',
    path: '/ocr-pdf',
    category: 'pdf',
    subcategory: 'ai'
  },
  {
    id: 'compare-pdf',
    name: 'Compare PDF',
    description: 'Show a side-by-side document comparison and easily spot changes between different file versions',
    icon: 'GitCompare',
    path: '/compare-pdf',
    category: 'pdf',
    subcategory: 'organize'
  },
  {
    id: 'redact-pdf',
    name: 'Redact PDF',
    description: 'Redact text and graphics to permanently remove sensitive information from a PDF',
    icon: 'EyeOff',
    path: '/redact-pdf',
    category: 'pdf',
    subcategory: 'security'
  },
  {
    id: 'crop-pdf',
    name: 'Crop PDF',
    description: 'Crop margins of PDF documents or select specific areas',
    icon: 'Crop',
    path: '/crop-pdf',
    category: 'pdf',
    subcategory: 'edit'
  },
  {
    id: 'translate-pdf',
    name: 'Translate PDF',
    description: 'Easily translate PDF files powered by AI. Keep fonts, layout, and formatting perfectly intact',
    icon: 'Languages',
    path: '/translate-pdf',
    category: 'pdf',
    subcategory: 'ai'
  }
];
