import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The keys you use to identify the views involved in a transition.
 */
export class UITransitionContextViewKey{
    /**
     * Creates a key to identify the views in a transition.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key that identifies the view shown at the beginning of the transition, or at the end of a canceled transition.
     */
    static from: UIKit.UITransitionContextViewKey
    /**
     * A key that identifies the view shown at the end of a completed transition.
     */
    static to: UIKit.UITransitionContextViewKey
}