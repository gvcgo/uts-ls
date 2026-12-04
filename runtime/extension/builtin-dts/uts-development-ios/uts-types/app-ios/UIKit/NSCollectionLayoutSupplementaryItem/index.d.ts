import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object used to add an extra visual decoration to an item in a collection view.
 */
export class NSCollectionLayoutSupplementaryItem extends UIKit.NSCollectionLayoutItem{
    /**
     * Creates a supplementary item of the specified size and element kind, an anchor relative to a container, and an anchor relative to an item.
     * @paramLabel layoutSize
     * @paramLabel elementKind
     * @paramLabel containerAnchor
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, elementKind: Swift.String, containerAnchor: UIKit.NSCollectionLayoutAnchor);
    /**
     * Creates a supplementary item of the specified size and element kind, an anchor relative to a container, and an anchor relative to an item.
     * @paramLabel layoutSize
     * @paramLabel elementKind
     * @paramLabel containerAnchor
     * @paramLabel itemAnchor
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, elementKind: Swift.String, containerAnchor: UIKit.NSCollectionLayoutAnchor, itemAnchor: UIKit.NSCollectionLayoutAnchor);
    /**
     * The vertical stacking order of the supplementary item in relation to other items in the section.
     */
    zIndex: Swift.Int
    /**
     * A string that identifies the type of supplementary item.
     */
    elementKind: Swift.String
    /**
     * The anchor between the supplementary item and the container it's attached to.
     */
    containerAnchor: UIKit.NSCollectionLayoutAnchor
    /**
     * The anchor between the supplementary item and the item it's attached to.
     */
    itemAnchor: UIKit.NSCollectionLayoutAnchor
    /**
     * Creates a supplementary item of the specified size and element kind, an anchor relative to a container, and an anchor relative to an item.
     * @paramLabel layoutSize
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize);
    /**
     * Creates a supplementary item of the specified size and element kind, an anchor relative to a container, and an anchor relative to an item.
     * @paramLabel layoutSize
     * @paramLabel supplementaryItems
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, supplementaryItems: UIKit.NSCollectionLayoutSupplementaryItem[]);
}