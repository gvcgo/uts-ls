import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A graphics renderer for creating PDFs.
 */
export class UIGraphicsPDFRenderer extends UIKit.UIGraphicsRenderer{
    /**
     * Creates a new graphics renderer with the specified bounds and format.
     * @paramLabel bounds
     * @paramLabel format
     */
    constructor(bounds: CoreFoundation.CGRect, format: UIKit.UIGraphicsPDFRendererFormat);
    /**
     * Creates a PDF from a set of drawing instructions and saves it to a specified URL.
     * @paramLabel to
     * @paramLabel withActions
     */
    writePDF(to: Foundation.URL, withActions: (param0: (UIKit.UIGraphicsPDFRendererContext))=> void): void;
    /**
     * Creates a PDF from a set of drawing instructions and returns it as a data object.
     * @paramLabel actions
     */
    pdfData(actions: (param0: (UIKit.UIGraphicsPDFRendererContext))=> void): Foundation.Data;
    /**
     * Creates a new graphics renderer with the specified bounds and format.
     * @paramLabel bounds
     */
    constructor(bounds: CoreFoundation.CGRect);
    /**
     * Creates a new graphics renderer with the specified bounds and format.
     */
    constructor();
}