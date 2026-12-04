import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An individual dimension representing an item’s width or height in a collection view.
 */
export class NSCollectionLayoutDimension extends ObjectiveC.NSObject{
    /**
     * Creates a dimension that is computed as a fraction of the width of the containing group.
     * @paramLabel _
     */
    static fractionalWidth(param1: CoreGraphics.CGFloat): NSCollectionLayoutDimension;
    /**
     * Creates a dimension that is computed as a fraction of the height of the containing group.
     * @paramLabel _
     */
    static fractionalHeight(param1: CoreGraphics.CGFloat): NSCollectionLayoutDimension;
    /**
     * Creates a dimension with an absolute point value.
     * @paramLabel _
     */
    static absolute(param1: CoreGraphics.CGFloat): NSCollectionLayoutDimension;
    /**
     * Creates a dimension with an estimated point value.
     * @paramLabel _
     */
    static estimated(param1: CoreGraphics.CGFloat): NSCollectionLayoutDimension;
    /**
     * A Boolean value that indicates whether the dimension is expressed as a fraction of its container's width.
     */
    isFractionalWidth: Swift.Bool
    /**
     * A Boolean value that indicates whether the dimension is expressed as a fraction of its container's height.
     */
    isFractionalHeight: Swift.Bool
    /**
     * A Boolean value that indicates whether the dimension is expressed as an absolute value.
     */
    isAbsolute: Swift.Bool
    /**
     * A Boolean value that indicates whether the dimension is expressed as an estimated value.
     */
    isEstimated: Swift.Bool
    /**
     * The floating-point value of the dimension.
     */
    dimension: CoreGraphics.CGFloat
}