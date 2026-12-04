import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An abstract superclass for items that you can add to a bar that appears at the bottom of the screen.
 */
export class UIBarItem extends ObjectiveC.NSObject{
    /**
     * Creates a bar item from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a bar item from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A Boolean value indicating whether the item is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * The title displayed on the item.
     */
    title: Swift.String
    /**
     * The image used to represent the item.
     */
    image: UIKit.UIImage
    /**
     * The image to use to represent the item in landscape orientation when using the iPhone appearance idiom.
     */
    landscapeImagePhone: UIKit.UIImage
    /**
     * The image to display for users who are blind or have low vision.
     */
    largeContentSizeImage: UIKit.UIImage
    /**
     * The image inset or outset for each edge.
     */
    imageInsets: UIKit.UIEdgeInsets
    /**
     * The image inset or outset for each edge of the image in landscape orientation when using the iPhone appearance idiom.
     */
    landscapeImagePhoneInsets: UIKit.UIEdgeInsets
    /**
     * The insets to apply to the bar item’s large image when displaying the image in an assistive UI.
     */
    largeContentSizeImageInsets: UIKit.UIEdgeInsets
    /**
     * The bar item’s tag, an app-supplied integer that you can use to identify bar item objects in your app.
     */
    tag: Swift.Int
    /**
     * Sets the title’s text attributes for a given control state.
     * @paramLabel _
     * @paramLabel for
     */
    setTitleTextAttributes(param1: , _for: UIKit.UIControl.State): void;
    /**
     * Returns the title’s text attributes for a given control state.
     * @paramLabel for
     */
    titleTextAttributes(_for: UIKit.UIControl.State): ;
}