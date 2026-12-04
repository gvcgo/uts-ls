export * from "./Direction"

import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A discrete gesture recognizer that interprets swiping gestures in one or more directions.
 */
export class UISwipeGestureRecognizer extends UIKit.UIGestureRecognizer{
    /**
     * The number of touches necessary for swipe recognition.
     */
    numberOfTouchesRequired: Swift.Int
    /**
     * The permitted direction of the swipe for this gesture recognizer.
     */
    direction: UIKit.UISwipeGestureRecognizer.Direction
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