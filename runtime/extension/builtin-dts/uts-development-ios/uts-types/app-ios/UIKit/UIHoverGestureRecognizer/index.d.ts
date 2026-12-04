import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A continuous gesture recognizer that interprets pointer movement over a view.
 */
export class UIHoverGestureRecognizer extends UIKit.UIGestureRecognizer{
    zOffset: CoreGraphics.CGFloat
    /**
     * @paramLabel target
     * @paramLabel action
     */
    constructor(target: any, action: ObjectiveC.Selector);
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}