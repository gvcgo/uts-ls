import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An object that draws pages of content to print, with or without the assistance of print formatters.
 */
export class UIPrintPageRenderer extends ObjectiveC.NSObject{
    /**
     * The height of the page header.
     */
    headerHeight: CoreGraphics.CGFloat
    /**
     * The height of the page footer.
     */
    footerHeight: CoreGraphics.CGFloat
    /**
     * The size of the paper for printing.
     */
    paperRect: CoreFoundation.CGRect
    /**
     * The area in which printing can occur.
     */
    printableRect: CoreFoundation.CGRect
    /**
     * The number of pages to render.
     */
    numberOfPages: Swift.Int
    /**
     * The print formatters for the page renderer.
     */
    printFormatters: UIKit.UIPrintFormatter[]
    /**
     * Returns the print formatters for a specified page.
     * @paramLabel at
     */
    printFormattersForPage(at: Swift.Int): UIKit.UIPrintFormatter[];
    /**
     * Adds a print formatter to the page renderer starting at the specified page.
     * @paramLabel _
     * @paramLabel startingAtPageAt
     */
    addPrintFormatter(param1: UIKit.UIPrintFormatter, startingAtPageAt: Swift.Int): void;
    /**
     * Determines the actual print-rendering quality according to the requested rendering quality.
     * @paramLabel forRequested
     */
    currentRenderingQuality(forRequested: UIKit.UIPrintRenderingQuality): UIKit.UIPrintRenderingQuality;
    /**
     * Prepares the renderer for drawing a range of pages.
     * @paramLabel forDrawingPages
     */
    prepare(forDrawingPages: Foundation._NSRange): void;
    /**
     * Draws a page of content for the printer.
     * @paramLabel at
     * @paramLabel in
     */
    drawPage(at: Swift.Int, _in: CoreFoundation.CGRect): void;
    /**
     * Performs custom drawing in addition to the specified print formatter’s drawing for a page.
     * @paramLabel _
     * @paramLabel forPageAt
     */
    drawPrintFormatter(param1: UIKit.UIPrintFormatter, forPageAt: Swift.Int): void;
    /**
     * Draws the header of a page.
     * @paramLabel at
     * @paramLabel in
     */
    drawHeaderForPage(at: Swift.Int, _in: CoreFoundation.CGRect): void;
    /**
     * Draws the content of a page.
     * @paramLabel at
     * @paramLabel in
     */
    drawContentForPage(at: Swift.Int, _in: CoreFoundation.CGRect): void;
    /**
     * Draws the footer of a page.
     * @paramLabel at
     * @paramLabel in
     */
    drawFooterForPage(at: Swift.Int, _in: CoreFoundation.CGRect): void;
    constructor();
}