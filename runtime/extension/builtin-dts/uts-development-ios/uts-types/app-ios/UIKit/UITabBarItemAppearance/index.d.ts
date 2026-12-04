export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object for customizing the appearance of tab bar items.
 */
export class UITabBarItemAppearance extends ObjectiveC.NSObject{
    /**
     * Creates an appearance object from data in an unarchiver.
     */
    constructor();
    /**
     * Creates an appearance object from data in an unarchiver.
     * @paramLabel style
     */
    constructor(style: UIKit.UITabBarItemAppearance.Style);
    /**
     * Creates an appearance object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a copy of the appearance object.
     */
    copy(): UITabBarItemAppearance;
    /**
     * Configures the tab bar item appearance object with appropriate values for the specified style.
     * @paramLabel for
     */
    configureWithDefault(_for: UIKit.UITabBarItemAppearance.Style): void;
    /**
     * The appearance data to apply to the tab bar item when it’s enabled, unselected, and not the focused item.
     */
    normal: UIKit.UITabBarItemStateAppearance
    /**
     * The appearance data to apply to the tab bar item when it’s selected.
     */
    selected: UIKit.UITabBarItemStateAppearance
    /**
     * The appearance data to apply to the tab bar item when it’s disabled.
     */
    disabled: UIKit.UITabBarItemStateAppearance
    /**
     * The appearance data to apply to the tab bar item when it’s focused.
     */
    focused: UIKit.UITabBarItemStateAppearance
}