import ConversionTool from './ConversionTools';

export default function PDFToExcel() {
  return (
    <ConversionTool
      title="PDF to Excel"
      description="Pull data straight from PDFs into Excel spreadsheets in a few short seconds"
      iconName="Table"
      acceptTypes=".pdf"
      outputFormat="excel"
      outputExtension="xlsx"
    />
  );
}
