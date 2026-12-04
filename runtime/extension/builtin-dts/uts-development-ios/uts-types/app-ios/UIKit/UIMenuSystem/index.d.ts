import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object representing a main or contextual menu system.
 */
export class UIMenuSystem extends ObjectiveC.NSObject{
    /**
     * The main menu system.
     */
    static main: UIKit.UIMenuSystem
    /**
     * The context menu system.
     */
    static context: UIKit.UIMenuSystem
    /**
     * Tells the menu system to rebuild all of its menus.
     */
    setNeedsRebuild(): void;
    /**
     * Tells the menu system to validate all of its menus.
     */
    setNeedsRevalidate(): void;
}