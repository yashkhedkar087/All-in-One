import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import VideoDownloader from './pages/VideoDownloader';
import MergePDF from './pages/MergePDF';
import SplitPDF from './pages/SplitPDF';
import JpgToPDF from './pages/JpgToPDF';
import RotatePDF from './pages/RotatePDF';
import CompressPDF from './pages/CompressPDF';
import EditPDF from './pages/EditPDF';
import PDFToJPG from './pages/PDFToJPG';
import WatermarkPDF from './pages/WatermarkPDF';
import ProtectPDF from './pages/ProtectPDF';
import OrganizePDF from './pages/OrganizePDF';
import CropPDF from './pages/CropPDF';
import PageNumbers from './pages/PageNumbers';
import SignPDF from './pages/SignPDF';
import RedactPDF from './pages/RedactPDF';
import ScanToPDF from './pages/ScanToPDF';
import ComparePDF from './pages/ComparePDF';
import OCRPDF from './pages/OCRPDF';
import PDFToWord from './pages/PDFToWord';
import PDFToPowerPoint from './pages/PDFToPowerPoint';
import PDFToExcel from './pages/PDFToExcel';
import WordToPDF from './pages/WordToPDF';
import PowerPointToPDF from './pages/PowerPointToPDF';
import ExcelToPDF from './pages/ExcelToPDF';
import UnlockPDF from './pages/UnlockPDF';
import PDFToPDFA from './pages/PDFToPDFA';
import RepairPDF from './pages/RepairPDF';
import HTMLToPDF from './pages/HTMLToPDF';
import TranslatePDF from './pages/TranslatePDF';
import PDFSummarizer from './pages/PDFSummarizer';
import PDFChat from './pages/PDFChat';
import BatchProcessing from './pages/BatchProcessing';
import UserDashboard from './pages/UserDashboard';
import AuthPage from './pages/AuthPage';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/video-downloader" element={<VideoDownloader />} />
          <Route path="/merge-pdf" element={<MergePDF />} />
          <Route path="/split-pdf" element={<SplitPDF />} />
          <Route path="/jpg-to-pdf" element={<JpgToPDF />} />
          <Route path="/rotate-pdf" element={<RotatePDF />} />
          <Route path="/compress-pdf" element={<CompressPDF />} />
          <Route path="/edit-pdf" element={<EditPDF />} />
          <Route path="/pdf-to-jpg" element={<PDFToJPG />} />
          <Route path="/watermark-pdf" element={<WatermarkPDF />} />
          <Route path="/protect-pdf" element={<ProtectPDF />} />
          <Route path="/organize-pdf" element={<OrganizePDF />} />
          <Route path="/crop-pdf" element={<CropPDF />} />
          <Route path="/page-numbers" element={<PageNumbers />} />
          <Route path="/sign-pdf" element={<SignPDF />} />
          <Route path="/redact-pdf" element={<RedactPDF />} />
          <Route path="/scan-to-pdf" element={<ScanToPDF />} />
          <Route path="/compare-pdf" element={<ComparePDF />} />
          <Route path="/ocr-pdf" element={<OCRPDF />} />
          <Route path="/pdf-to-word" element={<PDFToWord />} />
          <Route path="/pdf-to-powerpoint" element={<PDFToPowerPoint />} />
          <Route path="/pdf-to-excel" element={<PDFToExcel />} />
          <Route path="/word-to-pdf" element={<WordToPDF />} />
          <Route path="/powerpoint-to-pdf" element={<PowerPointToPDF />} />
          <Route path="/excel-to-pdf" element={<ExcelToPDF />} />
          <Route path="/unlock-pdf" element={<UnlockPDF />} />
          <Route path="/pdf-to-pdfa" element={<PDFToPDFA />} />
          <Route path="/repair-pdf" element={<RepairPDF />} />
          <Route path="/html-to-pdf" element={<HTMLToPDF />} />
          <Route path="/translate-pdf" element={<TranslatePDF />} />
          <Route path="/pdf-summarizer" element={<PDFSummarizer />} />
          <Route path="/pdf-chat" element={<PDFChat />} />
          <Route path="/batch-processing" element={<BatchProcessing />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
