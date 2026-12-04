export * from "./SystemItem"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object that describes an item in a tab bar.
 */
export class UITabBarItem extends UIKit.UIBarItem{
    /**
     * Creates a tab bar item from a serialized instance.
     */
    constructor();
    /**
     * Creates a tab bar item from a serialized instance.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a tab bar item from a serialized instance.
     * @paramLabel title
     * @paramLabel image
     * @paramLabel tag
     */
    constructor(title: Swift.String, image: UIKit.UIImage, tag: Swift.Int);
    /**
     * Creates a tab bar item from a serialized instance.
     * @paramLabel title
     * @paramLabel image
     * @paramLabel selectedImage
     */
    constructor(title: Swift.String, image: UIKit.UIImage, selectedImage: UIKit.UIImage);
    /**
     * Creates a tab bar item from a serialized instance.
     * @paramLabel tabBarSystemItem
     * @paramLabel tag
     */
    constructor(tabBarSystemItem: UIKit.UITabBarItem.SystemItem, tag: Swift.Int);
    /**
     * The source image the item uses to generate its selected image.
     */
    selectedImage: UIKit.UIImage
    /**
     * The text that the item’s badge displays.
     */
    badgeValue: Swift.String
    /**
     * The offset to apply to the title’s position. 
     */
    titlePositionAdjustment: UIKit.UIOffset
    /**
     * The background color of the item’s badge.
     */
    badgeColor: UIKit.UIColor
    /**
     * Registers text attributes that the badge uses for the specified state.
     * @paramLabel _
     * @paramLabel for
     */
    setBadgeTextAttributes(param1: , _for: UIKit.UIControl.State): void;
    /**
     * Returns the badge’s text attributes for the specified state.
     * @paramLabel for
     */
    badgeTextAttributes(_for: UIKit.UIControl.State): ;
    /**
     * The appearance settings for a tab bar.
     */
    standardAppearance: UIKit.UITabBarAppearance
    /**
     * The appearance settings for the tab bar when the edge of scrollable content aligns with the edge of the tab bar.
     */
    scrollEdgeAppearance: UIKit.UITabBarAppearance
}