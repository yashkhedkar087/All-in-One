import ConversionTool from './ConversionTools';

export default function PDFToPowerPoint() {
  return (
    <ConversionTool
      title="PDF to PowerPoint"
      description="Turn your PDF files into easy to edit PPT and PPTX slideshows"
      iconName="Presentation"
      acceptTypes=".pdf"
      outputFormat="powerpoint"
      outputExtension="pptx"
    />
  );
}
