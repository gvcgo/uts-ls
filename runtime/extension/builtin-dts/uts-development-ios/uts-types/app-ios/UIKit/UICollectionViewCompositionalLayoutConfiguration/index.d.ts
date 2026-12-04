import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * An object that defines scroll direction, section spacing, and headers or footers for the layout.
 */
export class UICollectionViewCompositionalLayoutConfiguration extends ObjectiveC.NSObject{
    /**
     * The axis that the content in the collection view layout scrolls along.
     */
    scrollDirection: UIKit.UICollectionView.ScrollDirection
    /**
     * The amount of space between the sections in the layout.
     */
    interSectionSpacing: CoreGraphics.CGFloat
    /**
     * An array of the supplementary items that are associated with the boundary edges of the entire layout, such as global headers and footers. 
     */
    boundarySupplementaryItems: UIKit.NSCollectionLayoutBoundarySupplementaryItem[]
    /**
     * The boundary to reference when defining content insets. 
     */
    contentInsetsReference: UIKit.UIContentInsetsReference
    constructor();
}