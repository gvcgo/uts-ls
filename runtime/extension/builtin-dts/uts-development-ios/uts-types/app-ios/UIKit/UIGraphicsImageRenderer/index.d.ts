import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A graphics renderer for creating Core Graphics-backed images.
 */
export class UIGraphicsImageRenderer extends UIKit.UIGraphicsRenderer{
    /**
     * Creates an image renderer with the specified size and format.
     * @paramLabel size
     */
    constructor(size: CoreFoundation.CGSize);
    /**
     * Creates an image renderer with the specified size and format.
     * @paramLabel size
     * @paramLabel format
     */
    constructor(size: CoreFoundation.CGSize, format: UIKit.UIGraphicsImageRendererFormat);
    /**
     * Creates an image renderer with the specified size and format.
     * @paramLabel bounds
     * @paramLabel format
     */
    constructor(bounds: CoreFoundation.CGRect, format: UIKit.UIGraphicsImageRendererFormat);
    /**
     * Creates an image from a set of drawing instructions.
     * @paramLabel actions
     */
    image(actions: (param0: (UIKit.UIGraphicsImageRendererContext))=> void): UIKit.UIImage;
    /**
     * Creates a PNG-encoded image from a set of drawing instructions.
     * @paramLabel actions
     */
    pngData(actions: (param0: (UIKit.UIGraphicsImageRendererContext))=> void): Foundation.Data;
    /**
     * Creates a JPEG-encoded image from a set of drawing instructions.
     * @paramLabel withCompressionQuality
     * @paramLabel actions
     */
    jpegData(withCompressionQuality: CoreGraphics.CGFloat, actions: (param0: (UIKit.UIGraphicsImageRendererContext))=> void): Foundation.Data;
    /**
     * Creates an image renderer with the specified size and format.
     * @paramLabel bounds
     */
    constructor(bounds: CoreFoundation.CGRect);
    /**
     * Creates an image renderer with the specified size and format.
     */
    constructor();
}