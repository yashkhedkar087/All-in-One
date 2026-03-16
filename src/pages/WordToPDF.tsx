import ConversionTool from './ConversionTools';

export default function WordToPDF() {
  return (
    <ConversionTool
      title="Word to PDF"
      description="Make DOC and DOCX files easy to read by converting them to PDF"
      iconName="FileType"
      acceptTypes=".doc,.docx"
      outputFormat="pdf"
      outputExtension="pdf"
    />
  );
}
