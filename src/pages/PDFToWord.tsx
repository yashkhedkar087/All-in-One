import ConversionTool from './ConversionTools';

export default function PDFToWord() {
  return (
    <ConversionTool
      title="PDF to Word"
      description="Easily convert your PDF files into easy to edit DOC and DOCX documents"
      iconName="FileText"
      acceptTypes=".pdf"
      outputFormat="word"
      outputExtension="docx"
    />
  );
}
