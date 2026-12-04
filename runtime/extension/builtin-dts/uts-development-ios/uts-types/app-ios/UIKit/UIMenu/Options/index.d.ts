import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIMenu{
    /**
     * Options for configuring a menu’s appearance.
     */
    export class Options{
        /**
         * Creates a menu options structure from data in an unarchiver.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option indicating the menu displays inline with its parent menu instead of displaying as a submenu.
         */
        static displayInline: UIKit.UIMenu.Options
        /**
         * An option indicating the menu’s appearance represents a destructive action.
         */
        static destructive: UIKit.UIMenu.Options
        /**
         * An option indicating whether the menu and its submenus allow a single menu item that’s in the “on” state.
         */
        static singleSelection: UIKit.UIMenu.Options
    }
}