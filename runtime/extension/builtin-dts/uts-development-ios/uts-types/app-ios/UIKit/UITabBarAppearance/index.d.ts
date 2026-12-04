import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * An object for customizing the appearance of a tab bar.
 */
export class UITabBarAppearance extends UIKit.UIBarAppearance{
    /**
     * The appearance attributes for items with a stacked layout.
     */
    stackedLayoutAppearance: UIKit.UITabBarItemAppearance
    /**
     * The appearance attributes for items displayed with an inline style.
     */
    inlineLayoutAppearance: UIKit.UITabBarItemAppearance
    /**
     * The appearance attributes for items displayed with an inline style in a compact environment.
     */
    compactInlineLayoutAppearance: UIKit.UITabBarItemAppearance
    /**
     * The tint color to apply to the selection indicator image.
     */
    selectionIndicatorTintColor: UIKit.UIColor
    /**
     * The image to draw for the selected item.
     */
    selectionIndicatorImage: UIKit.UIImage
    /**
     * The scheme to use when positioning stacked items within the tab bar.
     */
    stackedItemPositioning: UIKit.UITabBar.ItemPositioning
    /**
     * The width of stacked items in the tab bar.
     */
    stackedItemWidth: CoreGraphics.CGFloat
    /**
     * The amount of space to insert between stacked tab bar items.
     */
    stackedItemSpacing: CoreGraphics.CGFloat
    constructor();
    /**
     * @paramLabel idiom
     */
    constructor(idiom: UIKit.UIUserInterfaceIdiom);
    /**
     * @paramLabel barAppearance
     */
    constructor(barAppearance: UIKit.UIBarAppearance);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}