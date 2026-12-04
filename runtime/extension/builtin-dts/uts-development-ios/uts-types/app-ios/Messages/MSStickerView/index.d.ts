import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Messages from 'Messages';

/**
 * A view for displaying a sticker.
 */
export class MSStickerView extends UIKit.UIView{
    /**
     * Initializes a new sticker view with the provided sticker and frame.
     * @paramLabel frame
     * @paramLabel sticker
     */
    constructor(frame: CoreFoundation.CGRect, sticker: Messages.MSSticker);
    /**
     * The displayed sticker object.
     */
    sticker: Messages.MSSticker
    /**
     * The amount of time it takes to complete the sticker’s animation.
     */
    animationDuration: Swift.Double
    /**
     * Starts the sticker’s animation, beginning with the first frame.
     */
    startAnimating(): void;
    /**
     * Stops the sticker’s animation.
     */
    stopAnimating(): void;
    /**
     * Returns a Boolean value that indicates whether the sticker is animating.
     */
    isAnimating(): Swift.Bool;
    /**
     * Initializes a new sticker view with the provided sticker and frame.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes a new sticker view with the provided sticker and frame.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a new sticker view with the provided sticker and frame.
     */
    constructor();
}