export * from "./ItemStyle"
export * from "./SearchBarPlacement"
export * from "./BackButtonDisplayMode"
export * from "./LargeTitleDisplayMode"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The items that a navigation bar displays when the associated view controller is visible.
 */
export class UINavigationItem extends ObjectiveC.NSObject{
    /**
     * Creates a navigation item from data in an unarchiver.
     * @paramLabel title
     */
    constructor(title: Swift.String);
    /**
     * Creates a navigation item from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The navigation item’s title that displays in the navigation bar.
     */
    title: Swift.String
    /**
     * A custom view that displays in the center of the navigation bar when the receiver is the top item.
     */
    titleView: UIKit.UIView
    /**
     * A single line of text that displays at the top of the navigation bar.
     */
    prompt: Swift.String
    /**
     * The bar button item for adding a Back button to the navigation bar.
     */
    backBarButtonItem: UIKit.UIBarButtonItem
    /**
     * The custom title of the Back button.
     */
    backButtonTitle: Swift.String
    /**
     * A Boolean value that determines whether the navigation item hides the Back button.
     */
    hidesBackButton: Swift.Bool
    /**
     * Hides or shows the Back button, optionally animating the transition.
     * @paramLabel _
     * @paramLabel animated
     */
    setHidesBackButton(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * The display mode of the Back button.
     */
    backButtonDisplayMode: UIKit.UINavigationItem.BackButtonDisplayMode
    /**
     * The back action for the navigation bar.
     */
    backAction: UIKit.UIAction
    /**
     * A closure that generates the navigation item’s title menu.
     */
    titleMenuProvider: (param0: (UIKit.UIMenuElement[]))=> UIKit.UIMenu
    /**
     * An object that provides the document header for the title menu.
     */
    documentProperties: UIKit.UIDocumentProperties
    /**
     * An array of custom bar button items to display on the left (or leading) side of the navigation bar when the navigation item is the top item.
     */
    leftBarButtonItems: UIKit.UIBarButtonItem[]
    /**
     * An array of custom bar button items to display on the right (or trailing) side of the navigation bar when the navigation item is the top item. 
     */
    rightBarButtonItems: UIKit.UIBarButtonItem[]
    /**
     * Sets the left bar button items, optionally animating the transition to the new items.
     * @paramLabel _
     * @paramLabel animated
     */
    setLeftBarButtonItems(param1: UIKit.UIBarButtonItem[], animated: Swift.Bool): void;
    /**
     * Sets the right bar button items, optionally animating the transition to the new items. 
     * @paramLabel _
     * @paramLabel animated
     */
    setRightBarButtonItems(param1: UIKit.UIBarButtonItem[], animated: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether the left items display in addition to the Back button.
     */
    leftItemsSupplementBackButton: Swift.Bool
    /**
     * A custom bar button item that displays on the left (or leading) edge of the navigation bar when the navigation item is the top item. 
     */
    leftBarButtonItem: UIKit.UIBarButtonItem
    /**
     * A custom bar button item that displays on the right (or trailing) edge of the navigation bar when the navigation item is the top item. 
     */
    rightBarButtonItem: UIKit.UIBarButtonItem
    /**
     * Sets the custom bar button item, optionally animating the transition to the new item.
     * @paramLabel _
     * @paramLabel animated
     */
    setLeftBarButton(param1: UIKit.UIBarButtonItem, animated: Swift.Bool): void;
    /**
     * Sets the custom bar button item, optionally animating the transition to the view.
     * @paramLabel _
     * @paramLabel animated
     */
    setRightBarButton(param1: UIKit.UIBarButtonItem, animated: Swift.Bool): void;
    /**
     * A globally unique string that enables user customization of the navigation bar layout.
     */
    customizationIdentifier: Swift.String
    /**
     * Item groups to display in the leading section of the navigation bar.
     */
    leadingItemGroups: UIKit.UIBarButtonItemGroup[]
    /**
     * Customizable item groups to display in the center section of the navigation bar.
     */
    centerItemGroups: UIKit.UIBarButtonItemGroup[]
    /**
     * Item groups to display in the trailing section of the navigation bar.
     */
    trailingItemGroups: UIKit.UIBarButtonItemGroup[]
    /**
     * The item group to display on the trailing edge of the navigation bar, on the trailing side of the overflow and search items.
     */
    pinnedTrailingGroup: UIKit.UIBarButtonItemGroup
    /**
     * Additional items to present in the overflow menu.
     */
    additionalOverflowItems: UIKit.UIDeferredMenuElement
    /**
     * The item you can use as an anchor to present a custom UI from the overflow menu button.
     */
    overflowPresentationSource: UIKit.UIPopoverPresentationControllerSourceItem
    /**
     * The mode for displaying the title of the navigation bar.
     */
    largeTitleDisplayMode: UIKit.UINavigationItem.LargeTitleDisplayMode
    /**
     * A style that determines how the content of the navigation item lays out in the navigation bar.
     */
    style: UIKit.UINavigationItem.ItemStyle
    /**
     * The search controller to integrate into your navigation interface.
     */
    searchController: UIKit.UISearchController
    /**
     * A Boolean value that indicates whether the app hides the integrated search bar when scrolling any underlying content.
     */
    hidesSearchBarWhenScrolling: Swift.Bool
    /**
     * The preferred placement of the search bar in the navigation bar.
     */
    preferredSearchBarPlacement: UIKit.UINavigationItem.SearchBarPlacement
    /**
     * The placement of the search bar in the navigation bar.
     */
    searchBarPlacement: UIKit.UINavigationItem.SearchBarPlacement
    /**
     * The appearance settings for a standard-height navigation bar.
     */
    standardAppearance: UIKit.UINavigationBarAppearance
    /**
     * The appearance settings for a compact-height navigation bar.
     */
    compactAppearance: UIKit.UINavigationBarAppearance
    /**
     * The appearance settings for a standard-height navigation bar when the edge of scrollable content aligns with the edge of the navigation bar.
     */
    scrollEdgeAppearance: UIKit.UINavigationBarAppearance
    /**
     * The appearance settings for a compact-height navigation bar when the edge of scrollable content aligns with the edge of the navigation bar.
     */
    compactScrollEdgeAppearance: UIKit.UINavigationBarAppearance
    /**
     * Creates a navigation item from data in an unarchiver.
     */
    constructor();
    /**
     * The delegate for renaming the navigation item.
     */
    renameDelegate: UIKit.UINavigationItemRenameDelegate
}