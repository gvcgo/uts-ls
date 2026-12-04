export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A view that depicts the progress of a task over time.
 */
export class UIProgressView extends UIKit.UIView{
    /**
     * Creates a progress view from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a progress view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a progress view from data in an unarchiver.
     * @paramLabel progressViewStyle
     */
    constructor(progressViewStyle: UIKit.UIProgressView.Style);
    /**
     * The current graphical style of the progress view.
     */
    progressViewStyle: UIKit.UIProgressView.Style
    /**
     * The current progress of the progress view.
     */
    progress: Swift.Float
    /**
     * The color shown for the portion of the progress bar that’s filled.
     */
    progressTintColor: UIKit.UIColor
    /**
     * The color shown for the portion of the progress bar that isn’t filled.
     */
    trackTintColor: UIKit.UIColor
    /**
     * An image to use for the portion of the progress bar that’s filled.
     */
    progressImage: UIKit.UIImage
    /**
     * An image to use for the portion of the track that isn’t filled.
     */
    trackImage: UIKit.UIImage
    /**
     * Adjusts the current progress of the progress view, optionally animating the change.
     * @paramLabel _
     * @paramLabel animated
     */
    setProgress(param1: Swift.Float, animated: Swift.Bool): void;
    /**
     * The progress object to use for updating the progress view.
     */
    observedProgress: Foundation.Progress
    /**
     * Creates a progress view from data in an unarchiver.
     */
    constructor();
}