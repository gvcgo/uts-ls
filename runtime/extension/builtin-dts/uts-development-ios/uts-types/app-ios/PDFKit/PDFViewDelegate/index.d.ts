import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as PDFKit from 'PDFKit';

/**
 * The delegate for the 
 object.
 */
export interface PDFViewDelegate<PDFViewDelegate> extends NSObjectProtocol{
    /**
     * Handle clicks on URL links in a view.
     * @paramLabel onLink
     * @paramLabel with
     */
    pdfViewWillClick<PDFViewDelegate>(onLink: PDFKit.PDFView, _with: Foundation.URL): void;
    pdfViewParentViewController<PDFViewDelegate>(): UIKit.UIViewController;
    /**
     * Performs a find operation.
     * @paramLabel _
     */
    pdfViewPerformFind<PDFViewDelegate>(param1: PDFKit.PDFView): void;
    /**
     * Performs a go-to operation.
     * @paramLabel toPage
     */
    pdfViewPerformGo<PDFViewDelegate>(toPage: PDFKit.PDFView): void;
    /**
     * Opens a specified page.
     * @paramLabel _
     * @paramLabel forRemoteGoToAction
     */
    pdfViewOpenPDF<PDFViewDelegate>(param1: PDFKit.PDFView, forRemoteGoToAction: PDFKit.PDFActionRemoteGoTo): void;
}