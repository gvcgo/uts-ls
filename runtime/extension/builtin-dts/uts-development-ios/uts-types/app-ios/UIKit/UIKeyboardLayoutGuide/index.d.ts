import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A layout guide that represents the space the keyboard occupies in your app’s layout.
 */
export class UIKeyboardLayoutGuide extends UIKit.UITrackingLayoutGuide{
    /**
     * A Boolean value that determines if the layout guide tracks the keyboard when it’s undocked from the bottom of the screen.
     */
    followsUndockedKeyboard: Swift.Bool
    constructor();
}