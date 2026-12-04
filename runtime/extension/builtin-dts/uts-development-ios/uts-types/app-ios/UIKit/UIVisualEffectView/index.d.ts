import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object that implements some complex visual effects.
 */
export class UIVisualEffectView extends UIKit.UIView{
    /**
     * A view object that can have a visual effect view added to it.
     */
    contentView: UIKit.UIView
    /**
     * The visual effect provided by the view.
     */
    effect: UIKit.UIVisualEffect
    /**
     * Creates a visual effect view from data in an unarchiver.
     * @paramLabel effect
     */
    constructor(effect: UIKit.UIVisualEffect);
    /**
     * Creates a visual effect view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a visual effect view from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a visual effect view from data in an unarchiver.
     */
    constructor();
}