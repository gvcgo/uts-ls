import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that provides physics-related capabilities and animations for its dynamic items, and provides the context for those animations.
 */
export class UIDynamicAnimator extends ObjectiveC.NSObject{
    /**
     * Initializes a dynamic animator with a specified collection view layout.
     * @paramLabel referenceView
     */
    constructor(referenceView: UIKit.UIView);
    /**
     * Adds a dynamic behavior to a dynamic animator.
     * @paramLabel _
     */
    addBehavior(param1: UIKit.UIDynamicBehavior): void;
    /**
     * Removes a specified dynamic behavior from a dynamic animator.
     * @paramLabel _
     */
    removeBehavior(param1: UIKit.UIDynamicBehavior): void;
    /**
     * Removes all of the dynamic behaviors from a dynamic animator.
     */
    removeAllBehaviors(): void;
    /**
     * The view that a dynamic animator was initialized with.
     */
    referenceView: UIKit.UIView
    /**
     * The dynamic behaviors managed by a dynamic animator.
     */
    behaviors: UIKit.UIDynamicBehavior[]
    /**
     * Returns the dynamic items, from the animator’s behaviors, that intersect a specified rectangle.
     * @paramLabel in
     */
    items(_in: CoreFoundation.CGRect): UIKit.UIDynamicItem[];
    /**
     * Asks a dynamic animator to read the current state of a dynamic item, replacing the animator’s internal representation of the item’s state.
     * @paramLabel usingCurrentState
     */
    updateItem(usingCurrentState: UIKit.UIDynamicItem): void;
    /**
     *  Returns 
 if the dynamic animator is running.
     */
    isRunning: Swift.Bool
    /**
     * Returns the time interval since the dynamic animator started running.
     */
    elapsedTime: Swift.Double
    /**
     * The delegate for responding to pausing or resumption of animation.
     */
    delegate: UIKit.UIDynamicAnimatorDelegate
    /**
     * Initializes a dynamic animator with a specified collection view layout.
     */
    constructor();
    /**
     * Initializes a dynamic animator with a specified collection view layout.
     * @paramLabel collectionViewLayout
     */
    constructor(collectionViewLayout: UIKit.UICollectionViewLayout);
    /**
     * A convenience method for returning the layout attributes for a collection view cell.
     * @paramLabel at
     */
    layoutAttributesForCell(at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * A convenience method for returning the layout attributes for a collection view supplementary view.
     * @paramLabel ofKind
     * @paramLabel at
     */
    layoutAttributesForSupplementaryView(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * A convenience method for returning the layout attributes for a collection view decoration view.
     * @paramLabel ofKind
     * @paramLabel at
     */
    layoutAttributesForDecorationView(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
}