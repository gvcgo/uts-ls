import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * Methods that a navigation bar calls before and after it modifies its stack of navigation items.
 */
export interface UINavigationBarDelegate<UINavigationBarDelegate> extends UIBarPositioningDelegate, NSObjectProtocol{
    /**
     * Tells the delegate that an item was popped from the navigation bar.
     * @paramLabel _
     * @paramLabel shouldPush
     */
    navigationBar<UINavigationBarDelegate>(param1: UIKit.UINavigationBar, shouldPush: UIKit.UINavigationItem): Swift.Bool;
    /**
     * Tells the delegate that an item was popped from the navigation bar.
     * @paramLabel _
     * @paramLabel didPush
     */
    navigationBar<UINavigationBarDelegate>(param1: UIKit.UINavigationBar, didPush: UIKit.UINavigationItem): void;
    /**
     * Tells the delegate that an item was popped from the navigation bar.
     * @paramLabel _
     * @paramLabel shouldPop
     */
    navigationBar<UINavigationBarDelegate>(param1: UIKit.UINavigationBar, shouldPop: UIKit.UINavigationItem): Swift.Bool;
    /**
     * Tells the delegate that an item was popped from the navigation bar.
     * @paramLabel _
     * @paramLabel didPop
     */
    navigationBar<UINavigationBarDelegate>(param1: UIKit.UINavigationBar, didPop: UIKit.UINavigationItem): void;
    /**
     * Asks the delegate which section of the toolbar to host the navigation bar in.
     * @paramLabel _
     */
    navigationBarNSToolbarSection<UINavigationBarDelegate>(param1: UIKit.UINavigationBar): UIKit.UINavigationBar.NSToolbarSection;
}