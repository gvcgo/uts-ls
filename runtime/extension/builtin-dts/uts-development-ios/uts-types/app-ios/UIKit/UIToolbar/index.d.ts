import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A control that displays one or more buttons along the bottom edge of your interface. 
 */
export class UIToolbar extends UIKit.UIView{
    /**
     * The toolbar style that specifies its appearance.
     */
    barStyle: UIKit.UIBarStyle
    /**
     * The items displayed on the toolbar.
     */
    items: UIKit.UIBarButtonItem[]
    /**
     * A Boolean value that indicates whether the toolbar is translucent.
     */
    isTranslucent: Swift.Bool
    /**
     * Sets the items on the toolbar by animating the changes.
     * @paramLabel _
     * @paramLabel animated
     */
    setItems(param1: UIKit.UIBarButtonItem[], animated: Swift.Bool): void;
    /**
     * The tint color to apply to the bar button items.
     */
    tintColor: UIKit.UIColor
    /**
     * The tint color to apply to the toolbar background.
     */
    barTintColor: UIKit.UIColor
    /**
     * Sets the image to use for the background in a given position and with given metrics.
     * @paramLabel _
     * @paramLabel forToolbarPosition
     * @paramLabel barMetrics
     */
    setBackgroundImage(param1: UIKit.UIImage, forToolbarPosition: UIKit.UIBarPosition, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the image to use for the background in a given position and with given metrics.
     * @paramLabel forToolbarPosition
     * @paramLabel barMetrics
     */
    backgroundImage(forToolbarPosition: UIKit.UIBarPosition, barMetrics: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * Sets the image to use for the toolbar shadow in a given position.
     * @paramLabel _
     * @paramLabel forToolbarPosition
     */
    setShadowImage(param1: UIKit.UIImage, forToolbarPosition: UIKit.UIBarPosition): void;
    /**
     * Returns the image to use for the toolbar shadow in a given position.
     * @paramLabel forToolbarPosition
     */
    shadowImage(forToolbarPosition: UIKit.UIBarPosition): UIKit.UIImage;
    /**
     * The appearance settings to use for a standard-height toolbar.
     */
    standardAppearance: UIKit.UIToolbarAppearance
    /**
     * The appearance settings to use for a compact-height toolbar.
     */
    compactAppearance: UIKit.UIToolbarAppearance
    /**
     * The appearance settings for a standard-height toolbar when the edge of scrollable content aligns with the edge of the toolbar.
     */
    scrollEdgeAppearance: UIKit.UIToolbarAppearance
    /**
     * The appearance settings for a compact-height toolbar when the edge of any scrollable content aligns with the edge of a compact-height toolbar.
     */
    compactScrollEdgeAppearance: UIKit.UIToolbarAppearance
    /**
     * The toolbar’s delegate object.
     */
    delegate: UIKit.UIToolbarDelegate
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