import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The keys you use to identify the view controllers involved in a transition.
 */
export class UITransitionContextViewControllerKey{
    /**
     * Creates a key to identify the view controllers in a transition.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key that identifies the view controller that’s visible at the beginning of the transition, or at the end of a canceled transition.
     */
    static from: UIKit.UITransitionContextViewControllerKey
    /**
     * A key that identifies the view controller that’s visible at the end of a completed transition.
     */
    static to: UIKit.UITransitionContextViewControllerKey
}