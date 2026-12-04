import * as PDFKit from 'PDFKit';
import * as UIKit from 'UIKit';

export interface PDFPageOverlayViewProvider<PDFPageOverlayViewProvider> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel overlayViewFor
     */
    pdfView<PDFPageOverlayViewProvider>(param1: PDFKit.PDFView, overlayViewFor: PDFKit.PDFPage): UIKit.UIView;
    /**
     * @paramLabel _
     * @paramLabel willDisplayOverlayView
     * @paramLabel for
     */
    pdfView<PDFPageOverlayViewProvider>(param1: PDFKit.PDFView, willDisplayOverlayView: UIKit.UIView, _for: PDFKit.PDFPage): void;
    /**
     * @paramLabel _
     * @paramLabel willEndDisplayingOverlayView
     * @paramLabel for
     */
    pdfView<PDFPageOverlayViewProvider>(param1: PDFKit.PDFView, willEndDisplayingOverlayView: UIKit.UIView, _for: PDFKit.PDFPage): void;
}