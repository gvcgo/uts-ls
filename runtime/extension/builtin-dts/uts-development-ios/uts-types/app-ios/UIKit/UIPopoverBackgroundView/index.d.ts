import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * The background appearance for a popover.
 */
export class UIPopoverBackgroundView extends UIKit.UIView{
    /**
     * The distance (measured in points) from the center of the view to the center line of the arrow.
     */
    arrowOffset: CoreGraphics.CGFloat
    /**
     * The direction in which the popover arrow is pointing.
     */
    arrowDirection: UIKit.UIPopoverArrowDirection
    /**
     * Determines whether the default content appearance should be used for the popover.
     */
    static wantsDefaultContentAppearance: Swift.Bool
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