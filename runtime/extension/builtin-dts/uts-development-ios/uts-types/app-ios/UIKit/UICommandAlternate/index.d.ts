import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An object representing an alternative action for a command.
 */
export class UICommandAlternate extends ObjectiveC.NSObject{
    /**
     * The command alternative’s title.
     */
    title: Swift.String
    /**
     * The command alternative’s action-method selector.
     */
    action: ObjectiveC.Selector
    /**
     * The bit mask of modifier keys that the user must press to invoke the action for the alternative command.
     */
    modifierFlags: UIKit.UIKeyModifierFlags
    /**
     * Creates a command alternative from data in an unarchiver.
     * @paramLabel title
     * @paramLabel action
     * @paramLabel modifierFlags
     */
    constructor(title: Swift.String, action: ObjectiveC.Selector, modifierFlags: UIKit.UIKeyModifierFlags);
    /**
     * Creates a command alternative from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}