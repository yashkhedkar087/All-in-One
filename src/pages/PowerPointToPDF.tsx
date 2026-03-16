import ConversionTool from './ConversionTools';

export default function PowerPointToPDF() {
  return (
    <ConversionTool
      title="PowerPoint to PDF"
      description="Make PPT and PPTX slideshows easy to view by converting them to PDF"
      iconName="FileSliders"
      acceptTypes=".ppt,.pptx"
      outputFormat="pdf"
      outputExtension="pdf"
    />
  );
}
