export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A view that shows that a task is in progress.
 */
export class UIActivityIndicatorView extends UIKit.UIView{
    /**
     * Creates an activity indicator from data in an unarchiver.
     * @paramLabel style
     */
    constructor(style: UIKit.UIActivityIndicatorView.Style);
    /**
     * Creates an activity indicator from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates an activity indicator from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The basic appearance of the activity indicator.
     */
    style: UIKit.UIActivityIndicatorView.Style
    /**
     * A Boolean value that controls whether the activity indicator is hidden when the animation is stopped.
     */
    hidesWhenStopped: Swift.Bool
    /**
     * The color of the activity indicator.
     */
    color: UIKit.UIColor
    /**
     * Starts the animation of the progress indicator.
     */
    startAnimating(): void;
    /**
     * Stops the animation of the progress indicator.
     */
    stopAnimating(): void;
    /**
     * A Boolean value indicating whether the activity indicator is currently running its animation.
     */
    isAnimating: Swift.Bool
    /**
     * Creates an activity indicator from data in an unarchiver.
     */
    constructor();
}