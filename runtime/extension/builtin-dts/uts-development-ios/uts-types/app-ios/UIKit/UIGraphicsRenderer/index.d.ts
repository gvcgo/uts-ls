import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An abstract base class for creating graphics renderers.
 */
export class UIGraphicsRenderer extends ObjectiveC.NSObject{
    /**
     * Creates a new graphics renderer with the given bounds and format.
     * @paramLabel bounds
     */
    constructor(bounds: CoreFoundation.CGRect);
    /**
     * Creates a new graphics renderer with the given bounds and format.
     * @paramLabel bounds
     * @paramLabel format
     */
    constructor(bounds: CoreFoundation.CGRect, format: UIKit.UIGraphicsRendererFormat);
    /**
     * The format used to create the graphics renderer.
     */
    format: UIKit.UIGraphicsRendererFormat
    /**
     * A Boolean value specifying whether the renderer can create output images.
     */
    allowsImageOutput: Swift.Bool
    /**
     * Creates a new graphics renderer with the given bounds and format.
     */
    constructor();
    /**
     * Specifies the drawing context class used by this graphics renderer.
     */
    static rendererContextClass(): Swift.AnyObject.Type;
    /**
     * Creates a Core Graphics context configured according to the supplied format object.
     * @paramLabel with
     */
    static context(_with: UIKit.UIGraphicsRendererFormat): CoreGraphics.CGContext;
    /**
     * Applies the configuration specified in the renderer context to the Core Graphics context.
     * @paramLabel _
     * @paramLabel with
     */
    static prepare(param1: CoreGraphics.CGContext, _with: UIKit.UIGraphicsRendererContext): void;
    /**
     * Performs drawing actions on a Core Graphics context that the renderer prepares.
     * @paramLabel _
     * @paramLabel completionActions
     */
    runDrawingActions(param1: (param0: (UIKit.UIGraphicsRendererContext))=> void, completionActions: (param0: (UIKit.UIGraphicsRendererContext))=> void): void;
}