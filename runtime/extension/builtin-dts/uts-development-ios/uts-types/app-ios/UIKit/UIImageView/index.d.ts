import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view that displays a single image or a sequence of animated images in your interface.
 */
export class UIImageView extends UIKit.UIView{
    /**
     * Returns an image view initialized with the specified regular and highlighted images.
     * @paramLabel image
     */
    constructor(image: UIKit.UIImage);
    /**
     * Returns an image view initialized with the specified regular and highlighted images.
     * @paramLabel image
     * @paramLabel highlightedImage
     */
    constructor(image: UIKit.UIImage, highlightedImage: UIKit.UIImage);
    /**
     * The image displayed in the image view.
     */
    image: UIKit.UIImage
    /**
     * The highlighted image displayed in the image view.
     */
    highlightedImage: UIKit.UIImage
    /**
     * The configuration values to use when rendering the image.
     */
    preferredSymbolConfiguration: UIKit.UIImage.SymbolConfiguration
    /**
     * A Boolean value that determines whether user events are ignored and removed from the event queue.
     */
    isUserInteractionEnabled: Swift.Bool
    /**
     * A Boolean value that determines whether the image is highlighted.
     */
    isHighlighted: Swift.Bool
    /**
     * An array of 
 objects to use for an animation. 
     */
    animationImages: UIKit.UIImage[]
    /**
     * An array of 
 objects to use for an animation when the view is highlighted. 
     */
    highlightedAnimationImages: UIKit.UIImage[]
    /**
     * The amount of time it takes to go through one cycle of the images.
     */
    animationDuration: Swift.Double
    /**
     * Specifies the number of times to repeat the animation.
     */
    animationRepeatCount: Swift.Int
    /**
     * A color used to tint template images in the view hierarchy.
     */
    tintColor: UIKit.UIColor
    /**
     * Starts animating the images in the receiver.
     */
    startAnimating(): void;
    /**
     * Stops animating the images in the receiver.
     */
    stopAnimating(): void;
    /**
     * Returns a Boolean value indicating whether the animation is running.
     */
    isAnimating: Swift.Bool
    /**
     * Returns an image view initialized with the specified regular and highlighted images.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Returns an image view initialized with the specified regular and highlighted images.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns an image view initialized with the specified regular and highlighted images.
     */
    constructor();
}