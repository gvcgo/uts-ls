import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object for customizing the basic appearance of system bars.
 */
export class UIBarAppearance extends ObjectiveC.NSObject{
    /**
     * Creates an appearance object from data in an unarchiver.
     */
    constructor();
    /**
     * Creates an appearance object from data in an unarchiver.
     * @paramLabel idiom
     */
    constructor(idiom: UIKit.UIUserInterfaceIdiom);
    /**
     * The idiom targeted by this bar appearance object.
     */
    idiom: UIKit.UIUserInterfaceIdiom
    /**
     * Creates an appearance object from data in an unarchiver.
     * @paramLabel barAppearance
     */
    constructor(barAppearance: UIKit.UIBarAppearance);
    /**
     * Creates an appearance object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a copy of the appearance object.
     */
    copy(): UIBarAppearance;
    /**
     * Configures the bar appearance object with default background and shadow values.
     */
    configureWithDefaultBackground(): void;
    /**
     * Configures the bar appearance object with a set of opaque colors that are appropriate for the current theme.
     */
    configureWithOpaqueBackground(): void;
    /**
     * Configures the bar appearance object with a transparent background and no shadow.
     */
    configureWithTransparentBackground(): void;
    /**
     * The blur effect to apply to the bar’s background.
     */
    backgroundEffect: UIKit.UIBlurEffect
    /**
     * The background color of the bar.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The image to display on top of the bar’s background color.
     */
    backgroundImage: UIKit.UIImage
    /**
     * The content mode to use when displaying the bar’s background image.
     */
    backgroundImageContentMode: UIKit.UIView.ContentMode
    /**
     * The color to apply to the bar’s custom or default shadow.
     */
    shadowColor: UIKit.UIColor
    /**
     * The image to use for the bar’s shadow.
     */
    shadowImage: UIKit.UIImage
}