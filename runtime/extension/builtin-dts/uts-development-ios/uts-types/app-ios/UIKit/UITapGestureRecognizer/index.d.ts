import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A discrete gesture recognizer that interprets single or multiple taps.
 */
export class UITapGestureRecognizer extends UIKit.UIGestureRecognizer{
    /**
     * The number of taps necessary for gesture recognition.
     */
    numberOfTapsRequired: Swift.Int
    /**
     * The number of fingers that the user must tap for gesture recognition.
     */
    numberOfTouchesRequired: Swift.Int
    /**
     * The bit mask of the buttons the user must press for gesture recognition.
     */
    buttonMaskRequired: UIKit.UIEvent.ButtonMask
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