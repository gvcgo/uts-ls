import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object that specifies a key press perform on a hardware keyboard and the resulting action.
 */
export class UIKeyCommand extends UIKit.UICommand{
    /**
     * Creates a key command object that matches the specified input and has a title.
     */
    constructor();
    /**
     * Creates a key command object that matches the specified input and has a title.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The key command’s title.
     */
    title: Swift.String
    /**
     * The key command's image.
     */
    image: UIKit.UIImage
    /**
     * An elaborated title that explains the purpose of the key command.
     */
    discoverabilityTitle: Swift.String
    /**
     * The command's action-method selector.
     */
    action: ObjectiveC.Selector
    /**
     * The string of characters corresponding to the keys that must be pressed to match this key command. 
     */
    input: Swift.String
    /**
     * The bit mask of modifier flags that must be pressed to match this key command.
     */
    modifierFlags: UIKit.UIKeyModifierFlags
    /**
     * An object that contains data to associate with the key command.
     */
    propertyList: any
    /**
     * The attributes indicating the style of the key command.
     */
    attributes: UIKit.UIMenuElement.Attributes
    /**
     * The state of the key command.
     */
    state: UIKit.UIMenuElement.State
    /**
     * An array of alternative actions to take for the key command.
     */
    alternates: UIKit.UICommandAlternate[]
    /**
     * A Boolean value that indicates whether the key command takes precedence over text input or focus movements. 
     */
    wantsPriorityOverSystemBehavior: Swift.Bool
    /**
     * A Boolean value that determines whether the system automatically remaps keyboard shortcuts based on the keyboard layout.
     */
    allowsAutomaticLocalization: Swift.Bool
    /**
     * A Boolean value that determines whether the system automatically swaps input strings for some keyboard shortcuts when the interface direction changes. 
     */
    allowsAutomaticMirroring: Swift.Bool
    /**
     * Creates a key command object that matches the specified input and has a title.
     * @paramLabel input
     * @paramLabel modifierFlags
     * @paramLabel action
     */
    constructor(input: Swift.String, modifierFlags: UIKit.UIKeyModifierFlags, action: ObjectiveC.Selector);
    /**
     * Creates a key command object that matches the specified input and has a title.
     * @paramLabel input
     * @paramLabel modifierFlags
     * @paramLabel action
     * @paramLabel discoverabilityTitle
     */
    constructor(input: Swift.String, modifierFlags: UIKit.UIKeyModifierFlags, action: ObjectiveC.Selector, discoverabilityTitle: Swift.String);
    /**
     * A string representing the Up Arrow key.
     */
    static inputUpArrow: Swift.String
    /**
     * A string representing the Down Arrow key.
     */
    static inputDownArrow: Swift.String
    /**
     * A string representing the Left Arrow key.
     */
    static inputLeftArrow: Swift.String
    /**
     * A string representing the Right Arrow key.
     */
    static inputRightArrow: Swift.String
    /**
     * A string that represents the Escape key.
     */
    static inputEscape: Swift.String
    /**
     * A string representing the Page Up key.
     */
    static inputPageUp: Swift.String
    /**
     * A string representing the Page Down key.
     */
    static inputPageDown: Swift.String
    /**
     * A string representing the Home key.
     */
    static inputHome: Swift.String
    /**
     * A string representing the End key.
     */
    static inputEnd: Swift.String
    /**
     * A string representing the F1 key.
     */
    static f1: Swift.String
    /**
     * A string representing the F2 key.
     */
    static f2: Swift.String
    /**
     * A string representing the F3 key.
     */
    static f3: Swift.String
    /**
     * A string representing the F4 key.
     */
    static f4: Swift.String
    /**
     * A string representing the F5 key.
     */
    static f5: Swift.String
    /**
     * A string representing the F6 key.
     */
    static f6: Swift.String
    /**
     * A string representing the F7 key.
     */
    static f7: Swift.String
    /**
     * A string representing the F8 key.
     */
    static f8: Swift.String
    /**
     * A string representing the F9 key.
     */
    static f9: Swift.String
    /**
     * A string representing the F10 key.
     */
    static f10: Swift.String
    /**
     * A string representing the F11 key.
     */
    static f11: Swift.String
    /**
     * A string representing the F12 key.
     */
    static f12: Swift.String
    /**
     * A string that represents the Delete key.
     */
    static inputDelete: Swift.String
    /**
     * Creates a key command object that matches the specified input and has a title.
     * @paramLabel title
     * @paramLabel image
     * @paramLabel action
     * @paramLabel input
     * @paramLabel modifierFlags
     * @paramLabel propertyList
     * @paramLabel alternates
     * @paramLabel discoverabilityTitle
     * @paramLabel attributes
     * @paramLabel state
     */
    constructor(title: Swift.String, image: UIKit.UIImage, action: ObjectiveC.Selector, input: Swift.String, modifierFlags: UIKit.UIKeyModifierFlags, propertyList: any, alternates: UIKit.UICommandAlternate[], discoverabilityTitle: Swift.String, attributes: UIKit.UIMenuElement.Attributes, state: UIKit.UIMenuElement.State);
}