export * from "./ArrowDirection"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The menu interface for the Cut, Copy, Paste, Select, Select All, and Delete commands.
 */
export class UIMenuController extends ObjectiveC.NSObject{
    /**
     * Returns the menu controller.
     */
    static shared: UIKit.UIMenuController
    /**
     * The visibility of the editing menu.
     */
    isMenuVisible: Swift.Bool
    /**
     * Shows or hides the editing menu, optionally animating the action.
     * @paramLabel _
     * @paramLabel animated
     */
    setMenuVisible(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * Sets the area in a view above or below which the editing menu is positioned.
     * @paramLabel _
     * @paramLabel in
     */
    setTargetRect(param1: CoreFoundation.CGRect, _in: UIKit.UIView): void;
    /**
     * @paramLabel from
     * @paramLabel rect
     */
    showMenu(from: UIKit.UIView, rect: CoreFoundation.CGRect): void;
    /**
     * @paramLabel from
     */
    hideMenu(from: UIKit.UIView): void;
    hideMenu(): void;
    /**
     * The direction the arrow of the editing menu is pointing.
     */
    arrowDirection: UIKit.UIMenuController.ArrowDirection
    /**
     * The custom menu items for the editing menu.
     */
    menuItems: UIKit.UIMenuItem[]
    /**
     * Updates the appearance and enabled state of menu commands.
     */
    update(): void;
    /**
     * Returns the frame of the editing menu.
     */
    menuFrame: CoreFoundation.CGRect
    constructor();
    /**
     * Posted by the menu controller just before it shows the menu.
     */
    static willShowMenuNotification: Foundation.NSNotification.Name
    /**
     * Posted by the menu controller just after it shows the menu.
     */
    static didShowMenuNotification: Foundation.NSNotification.Name
    /**
     * Posted by the menu controller just before it hides the menu.
     */
    static willHideMenuNotification: Foundation.NSNotification.Name
    /**
     * Posted by the menu controller just after it hides the menu.
     */
    static didHideMenuNotification: Foundation.NSNotification.Name
    /**
     * Posted when the frame of a visible menu changes.
     */
    static menuFrameDidChangeNotification: Foundation.NSNotification.Name
}