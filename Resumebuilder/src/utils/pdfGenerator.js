import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const pdfGenerator = {
  // Generate PDF from resume element
  async generatePDF(elementId, filename = 'resume.pdf') {
    try {
      const element = document.getElementById(elementId);
      
      if (!element) {
        throw new Error('Resume element not found');
      }

      // Store original styles
      const originalOverflow = element.style.overflow;
      const originalHeight = element.style.height;
      
      // Temporarily adjust element for capture
      element.style.overflow = 'visible';
      element.style.height = 'auto';

      // Generate canvas from HTML
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 1200,
        windowHeight: element.scrollHeight
      });

      // Restore original styles
      element.style.overflow = originalOverflow;
      element.style.height = originalHeight;

      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true
      });

      // Calculate dimensions
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      // Add image to PDF
      pdf.addImage(
        imgData,
        'PNG',
        imgX,
        imgY,
        imgWidth * ratio,
        imgHeight * ratio
      );

      // Save PDF
      pdf.save(filename);
      
      return { success: true, error: null };
    } catch (error) {
      console.error('PDF generation error:', error);
      return { success: false, error: error.message };
    }
  },

  // Generate and return PDF as blob
  async generatePDFBlob(elementId) {
    try {
      const element = document.getElementById(elementId);
      
      if (!element) {
        throw new Error('Resume element not found');
      }

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);

      pdf.addImage(
        imgData,
        'PNG',
        0,
        0,
        imgWidth * ratio,
        imgHeight * ratio
      );

      return { blob: pdf.output('blob'), error: null };
    } catch (error) {
      return { blob: null, error: error.message };
    }
  }
};