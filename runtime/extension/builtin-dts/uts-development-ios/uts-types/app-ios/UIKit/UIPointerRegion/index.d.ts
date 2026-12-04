import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A rectangular region that interacts with pointer movements.
 */
export class UIPointerRegion extends ObjectiveC.NSObject{
    /**
     * The rectangle bounds of the region.
     */
    rect: CoreFoundation.CGRect
    /**
     * Axes along which the region latches after a primary click.
     */
    latchingAxes: UIKit.UIAxis
    /**
     * Creates a pointer region with the specified rectangle and optional identifier.
     * @paramLabel rect
     * @paramLabel identifier
     */
    constructor(rect: CoreFoundation.CGRect, identifier: Swift.AnyHashable);
    /**
     * An optional identifier for the region.
     */
    identifier: Swift.AnyHashable
}