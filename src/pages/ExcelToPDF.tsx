import ConversionTool from './ConversionTools';

export default function ExcelToPDF() {
  return (
    <ConversionTool
      title="Excel to PDF"
      description="Make EXCEL spreadsheets easy to read by converting them to PDF"
      iconName="FileSpreadsheet"
      acceptTypes=".xls,.xlsx"
      outputFormat="pdf"
      outputExtension="pdf"
    />
  );
}
