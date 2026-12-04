import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * The base class for the drawing environments for graphics renderers.
 */
export class UIGraphicsRendererContext extends ObjectiveC.NSObject{
    /**
     * The underlying Core Graphics context.
     */
    cgContext: CoreGraphics.CGContext
    /**
     * The format used to create the associated graphics renderer.
     */
    format: UIKit.UIGraphicsRendererFormat
    /**
     * Paints a rectangular area with the currently selected fill color.
     * @paramLabel _
     */
    fill(param1: CoreFoundation.CGRect): void;
    /**
     * Paints a rectangular area with the currently selected fill color.
     * @paramLabel _
     * @paramLabel blendMode
     */
    fill(param1: CoreFoundation.CGRect, blendMode: CoreGraphics.CGBlendMode): void;
    /**
     * Paints a rectangular path using the currently selected stroke color and specified blend mode.
     * @paramLabel _
     */
    stroke(param1: CoreFoundation.CGRect): void;
    /**
     * Paints a rectangular path using the currently selected stroke color and specified blend mode.
     * @paramLabel _
     * @paramLabel blendMode
     */
    stroke(param1: CoreFoundation.CGRect, blendMode: CoreGraphics.CGBlendMode): void;
    /**
     * Sets the clipping mask for the drawing context to the specified rectangle.
     * @paramLabel to
     */
    clip(to: CoreFoundation.CGRect): void;
    constructor();
}