import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A special type of layout object that lets you implement behaviors when changing from one layout to another in your collection view.  
 */
export class UICollectionViewTransitionLayout extends UIKit.UICollectionViewLayout{
    /**
     * The completion percentage of the transition.
     */
    transitionProgress: CoreGraphics.CGFloat
    /**
     * The collection view’s current layout object.
     */
    currentLayout: UIKit.UICollectionViewLayout
    /**
     * The collection view’s new layout object.
     */
    nextLayout: UIKit.UICollectionViewLayout
    /**
     * Creates a transition layout object from data in an unarchiver.
     * @paramLabel currentLayout
     * @paramLabel nextLayout
     */
    constructor(currentLayout: UIKit.UICollectionViewLayout, nextLayout: UIKit.UICollectionViewLayout);
    /**
     * Creates a transition layout object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Sets the value for an animatable key. 
     * @paramLabel _
     * @paramLabel forAnimatedKey
     */
    updateValue(param1: CoreGraphics.CGFloat, forAnimatedKey: Swift.String): void;
    /**
     * Returns the most recently set value for the specified key.
     * @paramLabel forAnimatedKey
     */
    value(forAnimatedKey: Swift.String): CoreGraphics.CGFloat;
}