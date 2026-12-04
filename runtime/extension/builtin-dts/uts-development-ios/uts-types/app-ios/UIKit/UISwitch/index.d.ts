export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A control that offers a binary choice, such as on/off.
 */
export class UISwitch extends UIKit.UIControl{
    /**
     * The color used to tint the appearance of the switch when it’s in the on position.
     */
    onTintColor: UIKit.UIColor
    /**
     * The color used to tint the appearance of the thumb.
     */
    thumbTintColor: UIKit.UIColor
    /**
     * The image displayed when the switch is in the on position.
     */
    onImage: UIKit.UIImage
    /**
     * The image displayed when the switch is in the off position.
     */
    offImage: UIKit.UIImage
    /**
     * The title displayed next to a checkbox-style switch.
     */
    title: Swift.String
    /**
     * The display style for the switch.
     */
    style: UIKit.UISwitch.Style
    /**
     * The preferred display style for the switch.
     */
    preferredStyle: UIKit.UISwitch.Style
    /**
     * A Boolean value that determines whether the switch is in the on or off position.
     */
    isOn: Swift.Bool
    /**
     * Creates a switch control from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a switch control from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Sets the state of the switch to the on or off position, optionally animating the transition.
     * @paramLabel _
     * @paramLabel animated
     */
    setOn(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * Creates a switch control from data in an unarchiver.
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * Creates a switch control from data in an unarchiver.
     */
    constructor();
}