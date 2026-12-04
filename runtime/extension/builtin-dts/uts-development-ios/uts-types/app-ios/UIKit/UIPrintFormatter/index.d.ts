import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * An abstract base class for print formatters, which are objects that lay out custom printable content that can cross page boundaries.
 */
export class UIPrintFormatter extends ObjectiveC.NSObject{
    /**
     * Returns the page renderer for the print formatter.
     */
    printPageRenderer: UIKit.UIPrintPageRenderer
    /**
     * Removes the print formatter from the page renderer.
     */
    removeFromPrintPageRenderer(): void;
    /**
     * The maximum height of the content area. 
     */
    maximumContentHeight: CoreGraphics.CGFloat
    /**
     * The maximum width of the content area.
     */
    maximumContentWidth: CoreGraphics.CGFloat
    /**
     * The distances the edges of content are inset from the printing rectangle.
     */
    contentInsets: UIKit.UIEdgeInsets
    /**
     * The margins for each printed page.
     */
    perPageContentInsets: UIKit.UIEdgeInsets
    /**
     * The index of the first page that the print formatter lays out.
     */
    startPage: Swift.Int
    /**
     * The number of pages to print.
     */
    pageCount: Swift.Int
    /**
     * A Boolean value that determines whether the system executes the print formatter’s rendering operations on the main thread.
     */
    requiresMainThread: Swift.Bool
    /**
     * Returns the area that encloses a specified page of content.
     * @paramLabel at
     */
    rectForPage(at: Swift.Int): CoreFoundation.CGRect;
    /**
     * Draws the portion of a print formatter’s content for the specified area of the specified page.
     * @paramLabel in
     * @paramLabel forPageAt
     */
    draw(_in: CoreFoundation.CGRect, forPageAt: Swift.Int): void;
    constructor();
}