import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object for customizing the appearance of bar button items.
 */
export class UIBarButtonItemAppearance extends ObjectiveC.NSObject{
    /**
     * Creates an appearance object from data in an unarchiver.
     */
    constructor();
    /**
     * Creates an appearance object from data in an unarchiver.
     * @paramLabel style
     */
    constructor(style: UIKit.UIBarButtonItem.Style);
    /**
     * Creates an appearance object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a copy of the appearance object.
     */
    copy(): UIBarButtonItemAppearance;
    /**
     * Configures the bar button item appearance object with appropriate values for the specified button style.
     * @paramLabel for
     */
    configureWithDefault(_for: UIKit.UIBarButtonItem.Style): void;
    /**
     * The appearance data to apply to the button when it’s in the normal state.
     */
    normal: UIKit.UIBarButtonItemStateAppearance
    /**
     * The appearance data to apply to the button when it’s in the highlighted state.
     */
    highlighted: UIKit.UIBarButtonItemStateAppearance
    /**
     * The appearance data to apply to the button when it’s in the disabled state.
     */
    disabled: UIKit.UIBarButtonItemStateAppearance
    /**
     * The appearance data to apply to the button when it’s focused.
     */
    focused: UIKit.UIBarButtonItemStateAppearance
}