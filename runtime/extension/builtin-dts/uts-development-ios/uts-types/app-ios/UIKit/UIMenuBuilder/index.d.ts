import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An interface for adding and removing menus from a menu system.
 */
export interface UIMenuBuilder<UIMenuBuilder>{
    /**
     * The menu system that the menu builder modifies.
     */
    system: UIKit.UIMenuSystem
    /**
     * Gets the menu for the specified menu identifier.
     * @paramLabel for
     */
    menu<UIMenuBuilder>(_for: UIKit.UIMenu.Identifier): UIKit.UIMenu;
    /**
     * Gets the action for the specified action identifier.
     * @paramLabel for
     */
    action<UIMenuBuilder>(_for: UIKit.UIAction.Identifier): UIKit.UIAction;
    /**
     * Replaces the specified menu with a new menu.
     * @paramLabel menu
     * @paramLabel with
     */
    replace<UIMenuBuilder>(menu: UIKit.UIMenu.Identifier, _with: UIKit.UIMenu): void;
    /**
     * Replaces the elements in a menu with the elements returned by the specified handler block.
     * @paramLabel ofMenu
     * @paramLabel from
     */
    replaceChildren<UIMenuBuilder>(ofMenu: UIKit.UIMenu.Identifier, from: (param0: (UIKit.UIMenuElement[]))=> UIKit.UIMenuElement[]): void;
    /**
     * Inserts a sibling menu after the specified menu.
     * @paramLabel _
     * @paramLabel beforeMenu
     */
    insertSibling<UIMenuBuilder>(param1: UIKit.UIMenu, beforeMenu: UIKit.UIMenu.Identifier): void;
    /**
     * Inserts a sibling menu after the specified menu.
     * @paramLabel _
     * @paramLabel afterMenu
     */
    insertSibling<UIMenuBuilder>(param1: UIKit.UIMenu, afterMenu: UIKit.UIMenu.Identifier): void;
    /**
     * Adds a child menu as the last element of the specified parent menu.
     * @paramLabel _
     * @paramLabel atStartOfMenu
     */
    insertChild<UIMenuBuilder>(param1: UIKit.UIMenu, atStartOfMenu: UIKit.UIMenu.Identifier): void;
    /**
     * Adds a child menu as the last element of the specified parent menu.
     * @paramLabel _
     * @paramLabel atEndOfMenu
     */
    insertChild<UIMenuBuilder>(param1: UIKit.UIMenu, atEndOfMenu: UIKit.UIMenu.Identifier): void;
    /**
     * Removes a menu from the menu system.
     * @paramLabel menu
     */
    remove<UIMenuBuilder>(menu: UIKit.UIMenu.Identifier): void;
    /**
     * Gets the command for the specified selector and property list.
     * @paramLabel for
     * @paramLabel propertyList
     */
    command<UIMenuBuilder>(_for: ObjectiveC.Selector, propertyList: any): UIKit.UICommand;
}