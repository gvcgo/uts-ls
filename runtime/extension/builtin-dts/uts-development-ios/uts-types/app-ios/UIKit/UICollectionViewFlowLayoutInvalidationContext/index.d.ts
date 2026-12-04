import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of properties for determining whether to recompute the size of items or their position in the layout.
 */
export class UICollectionViewFlowLayoutInvalidationContext extends UIKit.UICollectionViewLayoutInvalidationContext{
    /**
     * A Boolean indicating whether to recompute the size of items and views in the layout.
     */
    invalidateFlowLayoutDelegateMetrics: Swift.Bool
    /**
     * A Boolean indicating whether to recompute the layout attributes for items and views in the layout.
     */
    invalidateFlowLayoutAttributes: Swift.Bool
    constructor();
}