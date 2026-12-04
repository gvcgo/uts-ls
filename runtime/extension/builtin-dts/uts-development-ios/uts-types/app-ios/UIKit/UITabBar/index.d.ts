export * from "./ItemPositioning"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A control that displays one or more buttons in a tab bar for selecting between different subtasks, views, or modes in an app.
 */
export class UITabBar extends UIKit.UIView{
    /**
     * The tab bar’s delegate object.
     */
    delegate: UIKit.UITabBarDelegate
    /**
     * The items displayed by the tab bar.
     */
    items: UIKit.UITabBarItem[]
    /**
     * The currently selected item on the tab bar.
     */
    selectedItem: UIKit.UITabBarItem
    /**
     * Sets the items on the tab bar, optionally animating any changes into position.
     * @paramLabel _
     * @paramLabel animated
     */
    setItems(param1: UIKit.UITabBarItem[], animated: Swift.Bool): void;
    /**
     * Presents a standard interface that lets the user customize the contents of the tab bar.
     * @paramLabel _
     */
    beginCustomizingItems(param1: UIKit.UITabBarItem[]): void;
    /**
     * Dismisses the standard interface used to customize the tab bar.
     * @paramLabel animated
     */
    endCustomizing(animated: Swift.Bool): Swift.Bool;
    /**
     * A Boolean value indicating whether the user is currently customizing the tab bar.
     */
    isCustomizing: Swift.Bool
    /**
     * The tint color to apply to the tab bar items.
     */
    tintColor: UIKit.UIColor
    /**
     * The tint color to apply to the tab bar background.
     */
    barTintColor: UIKit.UIColor
    /**
     * The tint color to apply to unselected tabs.
     */
    unselectedItemTintColor: UIKit.UIColor
    /**
     * The tint color applied to the selected tab bar item.
     */
    selectedImageTintColor: UIKit.UIColor
    /**
     * The custom background image for the tab bar.
     */
    backgroundImage: UIKit.UIImage
    /**
     * The image to use for the selection indicator.
     */
    selectionIndicatorImage: UIKit.UIImage
    /**
     * The shadow image to use for the tab bar.
     */
    shadowImage: UIKit.UIImage
    /**
     * The positioning scheme for the tab bar items in the tab bar.
     */
    itemPositioning: UIKit.UITabBar.ItemPositioning
    /**
     * The width (in points) of tab bar items.
     */
    itemWidth: CoreGraphics.CGFloat
    /**
     * The amount of space (in points) to use between tab bar items.
     */
    itemSpacing: CoreGraphics.CGFloat
    /**
     * The tab bar style that specifies its appearance.
     */
    barStyle: UIKit.UIBarStyle
    /**
     * A Boolean value that indicates whether the tab bar is translucent.
     */
    isTranslucent: Swift.Bool
    /**
     * The appearance settings for a standard-height tab bar.
     */
    standardAppearance: UIKit.UITabBarAppearance
    /**
     * The appearance settings for the tab bar when the edge of scrollable content aligns with the edge of the tab bar.
     */
    scrollEdgeAppearance: UIKit.UITabBarAppearance
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}