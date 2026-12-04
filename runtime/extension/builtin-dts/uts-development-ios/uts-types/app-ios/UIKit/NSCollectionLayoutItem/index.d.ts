import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * The most basic component of a collection view’s layout.
 */
export class NSCollectionLayoutItem extends ObjectiveC.NSObject{
    /**
     * Creates an item of the specified size with an array of supplementary items to attach to the item.
     * @paramLabel layoutSize
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize);
    /**
     * Creates an item of the specified size with an array of supplementary items to attach to the item.
     * @paramLabel layoutSize
     * @paramLabel supplementaryItems
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, supplementaryItems: UIKit.NSCollectionLayoutSupplementaryItem[]);
    /**
     * The amount of space added around the content of the item to adjust its final size after its position is computed.
     */
    contentInsets: UIKit.NSDirectionalEdgeInsets
    /**
     * The amount of space added around the boundaries of the item between other items and this item's container.
     */
    edgeSpacing: UIKit.NSCollectionLayoutEdgeSpacing
    /**
     * The item's size expressed in width and height dimensions.
     */
    layoutSize: UIKit.NSCollectionLayoutSize
    /**
     * An array of the supplementary items attached to the item.
     */
    supplementaryItems: UIKit.NSCollectionLayoutSupplementaryItem[]
}