import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A data object containing the specific customizations for tab bar items in a particular state.
 */
export class UITabBarItemStateAppearance extends ObjectiveC.NSObject{
    /**
     * String attributes to apply to the text of the tab bar item’s title.
     */
    titleTextAttributes: 
    /**
     * The additional amount by which to offset the title horizontally and vertically.
     */
    titlePositionAdjustment: UIKit.UIOffset
    /**
     * The color of item icons.
     */
    iconColor: UIKit.UIColor
    /**
     * The additional amount by which to offset the badge horizontally and vertically.
     */
    badgePositionAdjustment: UIKit.UIOffset
    /**
     * The background color of the badge.
     */
    badgeBackgroundColor: UIKit.UIColor
    /**
     * String attributes to apply to the text of the item’s badge.
     */
    badgeTextAttributes: 
    /**
     * The additional amount by which to offset the badge’s title horizontally and vertically.
     */
    badgeTitlePositionAdjustment: UIKit.UIOffset
}