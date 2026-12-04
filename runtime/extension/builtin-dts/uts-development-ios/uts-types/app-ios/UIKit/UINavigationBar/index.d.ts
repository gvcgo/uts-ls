export * from "./NSToolbarSection"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Navigational controls that display in a bar along the top of the screen, usually in conjunction with a navigation controller.
 */
export class UINavigationBar extends UIKit.UIView{
    /**
     * The navigation bar style that specifies its appearance.
     */
    barStyle: UIKit.UIBarStyle
    /**
     * The navigation bar’s delegate object.
     */
    delegate: UIKit.UINavigationBarDelegate
    /**
     * A Boolean value that indicates whether the navigation bar is translucent.
     */
    isTranslucent: Swift.Bool
    /**
     * Pushes the given navigation item onto the navigation bar's stack and updates the UI.
     * @paramLabel _
     * @paramLabel animated
     */
    pushItem(param1: UIKit.UINavigationItem, animated: Swift.Bool): void;
    /**
     * Pops the top item from the navigation bar's stack and updates the UI.
     * @paramLabel animated
     */
    popItem(animated: Swift.Bool): UIKit.UINavigationItem;
    /**
     * The navigation item at the top of the navigation bar’s stack.
     */
    topItem: UIKit.UINavigationItem
    /**
     * The navigation item that is immediately below the topmost item on a navigation bar’s stack.
     */
    backItem: UIKit.UINavigationItem
    /**
     * An array of navigation items managed by the navigation bar.
     */
    items: UIKit.UINavigationItem[]
    /**
     * Replaces the navigation items currently managed by the navigation bar with the specified items. 
     * @paramLabel _
     * @paramLabel animated
     */
    setItems(param1: UIKit.UINavigationItem[], animated: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether the title displays in a large format.
     */
    prefersLargeTitles: Swift.Bool
    /**
     * The toolbar section that the navigation bar is currently using.
     */
    currentNSToolbarSection: UIKit.UINavigationBar.NSToolbarSection
    /**
     * The behavioral style of the navigation bar.
     */
    behavioralStyle: UIKit.UIBehavioralStyle
    /**
     * The preferred behavioral style of the navigation bar.
     */
    preferredBehavioralStyle: UIKit.UIBehavioralStyle
    /**
     * The tint color to apply to the navigation items and bar button items.
     */
    tintColor: UIKit.UIColor
    /**
     * The tint color to apply to the navigation bar background.
     */
    barTintColor: UIKit.UIColor
    /**
     * Sets the background image to use for a given bar position and set of metrics.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel barMetrics
     */
    setBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIBarPosition, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the background image to use for a given bar position and set of metrics.
     * @paramLabel for
     * @paramLabel barMetrics
     */
    backgroundImage(_for: UIKit.UIBarPosition, barMetrics: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * Sets the background image to use for a given bar position and set of metrics.
     * @paramLabel _
     * @paramLabel for
     */
    setBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIBarMetrics): void;
    /**
     * Returns the background image to use for a given bar position and set of metrics.
     * @paramLabel for
     */
    backgroundImage(_for: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * The shadow image to be used for the navigation bar.
     */
    shadowImage: UIKit.UIImage
    /**
     * Display attributes for the bar’s title text.
     */
    titleTextAttributes: 
    /**
     * Display attributes for the bar's large title text.
     */
    largeTitleTextAttributes: 
    /**
     * Sets the title’s vertical position adjustment for given bar metrics.
     * @paramLabel _
     * @paramLabel for
     */
    setTitleVerticalPositionAdjustment(param1: CoreGraphics.CGFloat, _for: UIKit.UIBarMetrics): void;
    /**
     * Returns the title’s vertical position adjustment for given bar metrics.
     * @paramLabel for
     */
    titleVerticalPositionAdjustment(_for: UIKit.UIBarMetrics): CoreGraphics.CGFloat;
    /**
     * The image shown beside the Back button.
     */
    backIndicatorImage: UIKit.UIImage
    /**
     * The image used as a mask for content during push and pop transitions.
     */
    backIndicatorTransitionMaskImage: UIKit.UIImage
    /**
     * The appearance settings for a standard-height navigation bar.
     */
    standardAppearance: UIKit.UINavigationBarAppearance
    /**
     * The appearance settings for a compact-height navigation bar. 
     */
    compactAppearance: UIKit.UINavigationBarAppearance
    /**
     * The appearance settings for the navigation bar when the edge of scrollable content aligns with the edge of the navigation bar.
     */
    scrollEdgeAppearance: UIKit.UINavigationBarAppearance
    /**
     * The appearance settings for a compact-height navigation bar when the edge of scrollable content aligns with the edge of the navigation bar.
     */
    compactScrollEdgeAppearance: UIKit.UINavigationBarAppearance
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