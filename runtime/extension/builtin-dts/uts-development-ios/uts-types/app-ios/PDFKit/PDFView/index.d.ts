import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * An object that encapsulates the functionality of PDF Kit into a single widget that you can add to your application using Interface Builder.
 */
export class PDFView extends UIKit.UIView{
    /**
     * Returns the document associated with a 
 object.
     */
    document: PDFKit.PDFDocument
    /**
     * Returns a Boolean value indicating whether the user can navigate to the first page of the document.
     */
    canGoToFirstPage: Swift.Bool
    /**
     * Navigates to the first page of the document.
     * @paramLabel _
     */
    goToFirstPage(param1: any): void;
    /**
     * Returns a Boolean value indicating whether the user can navigate to the last page of the document.
     */
    canGoToLastPage: Swift.Bool
    /**
     * Navigates to the last page of the document.
     * @paramLabel _
     */
    goToLastPage(param1: any): void;
    /**
     * Returns a Boolean value indicating whether the user can navigate to the next page of the document.
     */
    canGoToNextPage: Swift.Bool
    /**
     * Navigates to the next page of the document.
     * @paramLabel _
     */
    goToNextPage(param1: any): void;
    /**
     * Returns a Boolean value indicating whether the user can navigate to the previous page of the document.
     */
    canGoToPreviousPage: Swift.Bool
    /**
     * Navigates to the previous page of the document.
     * @paramLabel _
     */
    goToPreviousPage(param1: any): void;
    /**
     * Returns a Boolean value indicating whether the user can navigate to the previous page in the page history.
     */
    canGoBack: Swift.Bool
    /**
     * Navigates back one step in the page history.
     * @paramLabel _
     */
    goBack(param1: any): void;
    /**
     * Returns a Boolean value indicating whether the user can navigate to the next page in the page history.
     */
    canGoForward: Swift.Bool
    /**
     * Navigates forward one step in the page history.
     * @paramLabel _
     */
    goForward(param1: any): void;
    /**
     * Returns the current page.
     */
    currentPage: PDFKit.PDFPage
    /**
     * Navigates to the specified rectangle on the specified page.
     * @paramLabel to
     */
    go(to: PDFKit.PDFPage): void;
    /**
     * Returns a 
 object representing the current page and the current point in the view specified in page space.
     */
    currentDestination: PDFKit.PDFDestination
    /**
     * Navigates to the specified rectangle on the specified page.
     * @paramLabel to
     */
    go(to: PDFKit.PDFDestination): void;
    /**
     * Navigates to the specified rectangle on the specified page.
     * @paramLabel to
     */
    go(to: PDFKit.PDFSelection): void;
    /**
     * Navigates to the specified rectangle on the specified page.
     * @paramLabel to
     * @paramLabel on
     */
    go(to: CoreFoundation.CGRect, on: PDFKit.PDFPage): void;
    /**
     * The current display mode.
     */
    displayMode: PDFKit.PDFDisplayMode
    /**
     * The layout direction, either vertical or horizontal, for the given display mode.
     */
    displayDirection: PDFKit.PDFDisplayDirection
    /**
     * A Boolean value indicating whether the view is displaying page breaks.
     */
    displaysPageBreaks: Swift.Bool
    /**
     * The spacing between pages as defined by the top, bottom, left, and right margins.
     */
    pageBreakMargins: UIKit.UIEdgeInsets
    /**
     * The current style of display box.
     */
    displayBox: PDFKit.PDFDisplayBox
    /**
     * A Boolean value indicating whether the view will display the first page as a book cover (meaningful only when the document is in two-up or two-up continuous display mode). 
     */
    displaysAsBook: Swift.Bool
    /**
     * The presentation of pages from right-to-left.
     */
    displaysRTL: Swift.Bool
    /**
     * The view’s background color.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The interpolation quality for images drawn into the 
 context.
     */
    interpolationQuality: PDFKit.PDFInterpolationQuality
    pageShadowsEnabled: Swift.Bool
    /**
     * Changes the scroll view to use a 
 to layout and navigate pages. 
     * @paramLabel _
     * @paramLabel withViewOptions
     */
    usePageViewController(param1: Swift.Bool, withViewOptions: ): void;
    /**
     * A Boolean value indicating whether the scroll view is using a 
.
     */
    isUsingPageViewController: Swift.Bool
    /**
     * Returns the view’s delegate.
     */
    delegate: PDFKit.PDFViewDelegate
    pageOverlayViewProvider: PDFKit.PDFPageOverlayViewProvider
    /**
     * The current scale factor for the view.
     */
    scaleFactor: CoreGraphics.CGFloat
    /**
     * The minimum scaling factor for the PDF document. 
     */
    minScaleFactor: CoreGraphics.CGFloat
    /**
     * The maximum scaling factor for the PDF document. 
     */
    maxScaleFactor: CoreGraphics.CGFloat
    /**
     * A Boolean value indicating whether autoscaling is set.
     */
    autoScales: Swift.Bool
    /**
     * The "size to fit" scale factor that 
 would use for scaling the current document and layout. 
     */
    scaleFactorForSizeToFit: CoreGraphics.CGFloat
    /**
     * Zooms in by increasing the scaling factor.
     * @paramLabel _
     */
    zoomIn(param1: any): void;
    /**
     * Returns a Boolean value indicating whether the user can magnify the view and zoom in.
     */
    canZoomIn: Swift.Bool
    /**
     * Zooms out by decreasing the scaling factor.
     * @paramLabel _
     */
    zoomOut(param1: any): void;
    /**
     * Returns a Boolean value indicating whether the user can view an expanded area and zoom out.
     */
    canZoomOut: Swift.Bool
    /**
     * Returns the type of area for a specific cursor location point.
     * @paramLabel forMouse
     */
    areaOfInterest(forMouse: UIKit.UIEvent): PDFKit.PDFAreaOfInterest;
    /**
     * Returns the type of area for a specific cursor location point.
     * @paramLabel for
     */
    areaOfInterest(_for: CoreFoundation.CGPoint): PDFKit.PDFAreaOfInterest;
    /**
     * Performs the specified action.
     * @paramLabel _
     */
    perform(param1: PDFKit.PDFAction): void;
    /**
     * The current selection.
     */
    currentSelection: PDFKit.PDFSelection
    /**
     * Sets the current selection, in an animated way, if desired.
     * @paramLabel _
     * @paramLabel animate
     */
    setCurrentSelection(param1: PDFKit.PDFSelection, animate: Swift.Bool): void;
    /**
     * Clears the selection.
     */
    clearSelection(): void;
    /**
     * Selects all text in the document.
     * @paramLabel _
     */
    selectAll(param1: any): void;
    /**
     * Scrolls the view until the selection is visible. 
     * @paramLabel _
     */
    scrollSelectionToVisible(param1: any): void;
    /**
     * Returns the array of selections that are highlighted using 
.
     */
    highlightedSelections: PDFKit.PDFSelection[]
    /**
     * Draw and render a visible page to a context.
     * @paramLabel _
     * @paramLabel to
     */
    draw(param1: PDFKit.PDFPage, to: CoreGraphics.CGContext): void;
    /**
     * Perform post-page rendering for a page rendered to a context.
     * @paramLabel _
     * @paramLabel to
     */
    drawPagePost(param1: PDFKit.PDFPage, to: CoreGraphics.CGContext): void;
    /**
     * Copies the text in the selection, if any, to the Pasteboard.
     * @paramLabel _
     */
    copy(param1: any): void;
    /**
     * Returns the page containing a point specified in view coordinates.
     * @paramLabel for
     * @paramLabel nearest
     */
    page(_for: CoreFoundation.CGPoint, nearest: Swift.Bool): PDFKit.PDFPage;
    /**
     * Converts a rectangle from page space to view space.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGPoint, to: PDFKit.PDFPage): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from page space to view space.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGRect, to: PDFKit.PDFPage): CoreFoundation.CGRect;
    /**
     * Converts a rectangle from page space to view space.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGPoint, from: PDFKit.PDFPage): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from page space to view space.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGRect, from: PDFKit.PDFPage): CoreFoundation.CGRect;
    /**
     * The innermost view used by 
 or by your 
 subclass.
     */
    documentView: UIKit.UIView
    /**
     * Performs layout of the inner views.
     */
    layoutDocumentView(): void;
    /**
     * Tells the PDF view that an annotation on the specified page has changed.
     * @paramLabel on
     */
    annotationsChanged(on: PDFKit.PDFPage): void;
    /**
     * Returns the size needed to display a row of the current document page.
     * @paramLabel for
     */
    rowSize(_for: PDFKit.PDFPage): CoreFoundation.CGSize;
    /**
     * Returns an array of 
 objects that represent the currently visible pages.
     */
    visiblePages: PDFKit.PDFPage[]
    /**
     * A Boolean value indicating whether to turns on or off data detection, which adds annotations for detected URLs in a page.
     */
    enableDataDetectors: Swift.Bool
    isInMarkupMode: Swift.Bool
    findInteraction: UIKit.UIFindInteraction
    isFindInteractionEnabled: Swift.Bool
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}