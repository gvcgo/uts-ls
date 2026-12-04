import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A context object that declares which parts of your layout need to be updated when the layout is invalidated. 
 */
export class UICollectionViewLayoutInvalidationContext extends ObjectiveC.NSObject{
    /**
     * A Boolean that indicates that all layout data should be marked as invalid.
     */
    invalidateEverything: Swift.Bool
    /**
     * A Boolean that indicates whether the layout should ask for new section and item counts. 
     */
    invalidateDataSourceCounts: Swift.Bool
    /**
     * Adds the cells at the specified index paths to the list of invalid items.
     * @paramLabel at
     */
    invalidateItems(at: Foundation.IndexPath[]): void;
    /**
     * Adds the supplementary views at the specified index paths to the list of invalid items.
     * @paramLabel ofKind
     * @paramLabel at
     */
    invalidateSupplementaryElements(ofKind: Swift.String, at: Foundation.IndexPath[]): void;
    /**
     * Adds the decoration views at the specified index paths to the list of invalid items.
     * @paramLabel ofKind
     * @paramLabel at
     */
    invalidateDecorationElements(ofKind: Swift.String, at: Foundation.IndexPath[]): void;
    /**
     * An array of index paths representing the cells that were invalidated.
     */
    invalidatedItemIndexPaths: Foundation.IndexPath[]
    /**
     * A dictionary that identifies the supplementary views that were invalidated.
     */
    invalidatedSupplementaryIndexPaths: 
    /**
     * A dictionary that identifies the decoration views that were invalidated.
     */
    invalidatedDecorationIndexPaths: 
    /**
     * The delta value to be applied to the collection view’s content offset.
     */
    contentOffsetAdjustment: CoreFoundation.CGPoint
    /**
     * The delta value to be applied to the collection view’s content size. 
     */
    contentSizeAdjustment: CoreFoundation.CGSize
    /**
     * An array of index paths representing the previous location of moving items in the collection view.
     */
    previousIndexPathsForInteractivelyMovingItems: Foundation.IndexPath[]
    /**
     * An array of index paths representing the new location of moving items in the collection view.
     */
    targetIndexPathsForInteractivelyMovingItems: Foundation.IndexPath[]
    /**
     * The current point used to determine the placement of moving items.
     */
    interactiveMovementTarget: CoreFoundation.CGPoint
    constructor();
}