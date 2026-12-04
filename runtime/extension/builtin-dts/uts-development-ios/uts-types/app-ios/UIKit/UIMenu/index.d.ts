export * from "./ElementSize"
export * from "./Options"
export * from "./Identifier"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A container for grouping related menu elements in an app menu or contextual menu.
 */
export class UIMenu extends UIKit.UIMenuElement{
    /**
     * The unique identifier for the current menu.
     */
    identifier: UIKit.UIMenu.Identifier
    /**
     * The configuration options for the current menu.
     */
    options: UIKit.UIMenu.Options
    /**
     * The size of the menu’s child elements.
     */
    preferredElementSize: UIKit.UIMenu.ElementSize
    /**
     * The contents of the menu.
     */
    children: UIKit.UIMenuElement[]
    selectedElements: UIKit.UIMenuElement[]
    /**
     * Creates a menu from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new menu with the same configuration as the current menu, but with a new set of child elements.
     * @paramLabel _
     */
    replacingChildren(param1: UIKit.UIMenuElement[]): UIKit.UIMenu;
    /**
     * Creates a menu from data in an unarchiver.
     * @paramLabel title
     * @paramLabel image
     * @paramLabel identifier
     * @paramLabel options
     * @paramLabel children
     */
    constructor(title: Swift.String, image: UIKit.UIImage, identifier: UIKit.UIMenu.Identifier, options: UIKit.UIMenu.Options, children: UIKit.UIMenuElement[]);
    /**
     * Creates a menu from data in an unarchiver.
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel image
     * @paramLabel identifier
     * @paramLabel options
     * @paramLabel children
     */
    constructor(title: Swift.String, subtitle: Swift.String, image: UIKit.UIImage, identifier: UIKit.UIMenu.Identifier, options: UIKit.UIMenu.Options, children: UIKit.UIMenuElement[]);
    /**
     * Creates a menu from data in an unarchiver.
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel image
     * @paramLabel identifier
     * @paramLabel options
     * @paramLabel preferredElementSize
     * @paramLabel children
     */
    constructor(title: Swift.String, subtitle: Swift.String, image: UIKit.UIImage, identifier: UIKit.UIMenu.Identifier, options: UIKit.UIMenu.Options, preferredElementSize: UIKit.UIMenu.ElementSize, children: UIKit.UIMenuElement[]);
}