export * from "./Position"

import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A visual focus effect that draws a halo around the focus item.
 */
export class UIFocusHaloEffect extends UIKit.UIFocusEffect{
    /**
     * Creates a halo effect using the specified Bézier path.
     * @paramLabel rect
     */
    constructor(rect: CoreFoundation.CGRect);
    /**
     * Creates a halo effect using the specified Bézier path.
     * @paramLabel roundedRect
     * @paramLabel cornerRadius
     * @paramLabel curve
     */
    constructor(roundedRect: CoreFoundation.CGRect, cornerRadius: CoreGraphics.CGFloat, curve: QuartzCore.CALayerCornerCurve);
    /**
     * Creates a halo effect using the specified Bézier path.
     * @paramLabel path
     */
    constructor(path: UIKit.UIBezierPath);
    /**
     * The container view to place the halo effect into.
     */
    containerView: UIKit.UIView
    /**
     * The view to place the halo effect above.
     */
    referenceView: UIKit.UIView
    /**
     * The position of the halo effect relative to its shape.
     */
    position: UIKit.UIFocusHaloEffect.Position
    /**
     * Creates a halo effect using the specified Bézier path.
     */
    constructor();
}