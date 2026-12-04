import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that provides information about the state of a keyboard key.
 */
export class UIKey extends ObjectiveC.NSObject{
    /**
     * A string that represents the text value of the key combined with any active modifier keys.
     */
    characters: Swift.String
    /**
     * A string that represents the text value of the key without modifier keys.
     */
    charactersIgnoringModifiers: Swift.String
    /**
     * The modifier keys pressed and held while the user presses the key.
     */
    modifierFlags: UIKit.UIKeyModifierFlags
    /**
     * The HID usage code of the key.
     */
    keyCode: UIKit.UIKeyboardHIDUsage
    constructor();
}