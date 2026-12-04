import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An object that defines the space between or around items in a collection view.
 */
export class NSCollectionLayoutSpacing extends ObjectiveC.NSObject{
    /**
     * Creates a space equivalent to or greater than the specified number of points, depending on the available space.
     * @paramLabel _
     */
    static flexible(param1: CoreGraphics.CGFloat): NSCollectionLayoutSpacing;
    /**
     * Creates a space equivalent to the specified number of points.
     * @paramLabel _
     */
    static fixed(param1: CoreGraphics.CGFloat): NSCollectionLayoutSpacing;
    /**
     * The floating-point value of the space.
     */
    spacing: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the space is flexible.
     */
    isFlexible: Swift.Bool
    /**
     * A Boolean value that indicates whether the space is fixed to a specific number of points.
     */
    isFixed: Swift.Bool
}