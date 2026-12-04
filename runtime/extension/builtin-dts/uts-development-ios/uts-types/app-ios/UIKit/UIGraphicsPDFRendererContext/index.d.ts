import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';

/**
 * The drawing environment for a PDF renderer.
 */
export class UIGraphicsPDFRendererContext extends UIKit.UIGraphicsRendererContext{
    /**
     * The bounds of the PDF context for the current page.
     */
    pdfContextBounds: CoreFoundation.CGRect
    /**
     * Marks the beginning of a new page in the PDF context and configures it using the specified values.
     */
    beginPage(): void;
    /**
     * Marks the beginning of a new page in the PDF context and configures it using the specified values.
     * @paramLabel withBounds
     * @paramLabel pageInfo
     */
    beginPage(withBounds: CoreFoundation.CGRect, pageInfo: ): void;
    /**
     * Creates a link to an external resource defined by a URL
     * @paramLabel _
     * @paramLabel for
     */
    setURL(param1: Foundation.URL, _for: CoreFoundation.CGRect): void;
    /**
     * Creates a named destination point in the current PDF page.
     * @paramLabel withName
     * @paramLabel at
     */
    addDestination(withName: Swift.String, at: CoreFoundation.CGPoint): void;
    /**
     * Creates a link rectangle in the current page that jumps the PDF viewer to the named destination when clicked.
     * @paramLabel _
     * @paramLabel for
     */
    setDestinationWithName(param1: Swift.String, _for: CoreFoundation.CGRect): void;
    constructor();
}