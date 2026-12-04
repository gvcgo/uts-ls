import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that indicate which modifier keys are pressed.
 */
export class UIKeyModifierFlags{
    /**
     * Creates a modifier-flags structure from data in an unarchiver.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * A modifier flag that indicates the user pressed the Caps Lock key.
     */
    static alphaShift: UIKit.UIKeyModifierFlags
    /**
     * A modifier flag that indicates the user pressed the Shift key.
     */
    static shift: UIKit.UIKeyModifierFlags
    /**
     * A modifier flag that indicates the user pressed the Control key.
     */
    static control: UIKit.UIKeyModifierFlags
    /**
     * A modifier flag that indicates the user pressed the Option key.
     */
    static alternate: UIKit.UIKeyModifierFlags
    /**
     * A modifier flag that indicates the user pressed the Command key.
     */
    static command: UIKit.UIKeyModifierFlags
    /**
     * A modifier flag that indicates the user pressed a key located on the numeric keypad.
     */
    static numericPad: UIKit.UIKeyModifierFlags
}