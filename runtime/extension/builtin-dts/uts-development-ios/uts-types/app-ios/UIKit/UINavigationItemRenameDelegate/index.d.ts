import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Methods an object implements to rename a navigation item.
 */
export interface UINavigationItemRenameDelegate<UINavigationItemRenameDelegate>{
    /**
     * Tells the delegate when the rename process ends.
     * @paramLabel _
     * @paramLabel didEndRenamingWith
     */
    navigationItem<UINavigationItemRenameDelegate>(param1: UIKit.UINavigationItem, didEndRenamingWith: Swift.String): void;
    /**
     * Asks the delegate whether the navigation item supports renaming.
     * @paramLabel _
     */
    navigationItemShouldBeginRenaming<UINavigationItemRenameDelegate>(param1: UIKit.UINavigationItem): Swift.Bool;
    /**
     * Tells the delegate when the rename process ends.
     * @paramLabel _
     * @paramLabel willBeginRenamingWith
     * @paramLabel selectedRange
     */
    navigationItem<UINavigationItemRenameDelegate>(param1: UIKit.UINavigationItem, willBeginRenamingWith: Swift.String, selectedRange: Swift.Range<Swift.String.Index>): [Swift.String, Swift.Range<Swift.String.Index>];
    /**
     * Tells the delegate when the rename process ends.
     * @paramLabel _
     * @paramLabel shouldEndRenamingWith
     */
    navigationItem<UINavigationItemRenameDelegate>(param1: UIKit.UINavigationItem, shouldEndRenamingWith: Swift.String): Swift.Bool;
    /**
     * Asks the delegate whether the navigation item supports renaming.
     * @paramLabel _
     */
    navigationItemShouldBeginRenaming<UINavigationItemRenameDelegate>(param1: UIKit.UINavigationItem): Swift.Bool;
    /**
     * Tells the delegate when the rename process ends.
     * @paramLabel _
     * @paramLabel willBeginRenamingWith
     * @paramLabel selectedRange
     */
    navigationItem<UINavigationItemRenameDelegate>(param1: UIKit.UINavigationItem, willBeginRenamingWith: Swift.String, selectedRange: Swift.Range<Swift.String.Index>): [Swift.String, Swift.Range<Swift.String.Index>];
    /**
     * Tells the delegate when the rename process ends.
     * @paramLabel _
     * @paramLabel shouldEndRenamingWith
     */
    navigationItem<UINavigationItemRenameDelegate>(param1: UIKit.UINavigationItem, shouldEndRenamingWith: Swift.String): Swift.Bool;
}