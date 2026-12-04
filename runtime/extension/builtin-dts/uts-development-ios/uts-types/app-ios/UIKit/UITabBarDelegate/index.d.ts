import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The 
 protocol defines optional methods for a delegate of a 
 object. The 
 class provides the ability for the user to reorder, remove, and add items to the tab bar; this process is referred to as customizing the tab bar. The tab bar delegate receives messages when customizing occurs. 
 */
export interface UITabBarDelegate<UITabBarDelegate> extends NSObjectProtocol{
    /**
     * Sent to the delegate when the user selects a tab bar item.
     * @paramLabel _
     * @paramLabel didSelect
     */
    tabBar<UITabBarDelegate>(param1: UIKit.UITabBar, didSelect: UIKit.UITabBarItem): void;
    /**
     * Sent to the delegate when the user selects a tab bar item.
     * @paramLabel _
     * @paramLabel willBeginCustomizing
     */
    tabBar<UITabBarDelegate>(param1: UIKit.UITabBar, willBeginCustomizing: UIKit.UITabBarItem[]): void;
    /**
     * Sent to the delegate when the user selects a tab bar item.
     * @paramLabel _
     * @paramLabel didBeginCustomizing
     */
    tabBar<UITabBarDelegate>(param1: UIKit.UITabBar, didBeginCustomizing: UIKit.UITabBarItem[]): void;
    /**
     * Sent to the delegate when the user selects a tab bar item.
     * @paramLabel _
     * @paramLabel willEndCustomizing
     * @paramLabel changed
     */
    tabBar<UITabBarDelegate>(param1: UIKit.UITabBar, willEndCustomizing: UIKit.UITabBarItem[], changed: Swift.Bool): void;
    /**
     * Sent to the delegate when the user selects a tab bar item.
     * @paramLabel _
     * @paramLabel didEndCustomizing
     * @paramLabel changed
     */
    tabBar<UITabBarDelegate>(param1: UIKit.UITabBar, didEndCustomizing: UIKit.UITabBarItem[], changed: Swift.Bool): void;
}