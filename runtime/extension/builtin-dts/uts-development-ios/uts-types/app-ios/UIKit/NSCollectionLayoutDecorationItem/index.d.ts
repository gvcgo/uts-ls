import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object used to add a background to a section of a collection view.
 */
export class NSCollectionLayoutDecorationItem extends UIKit.NSCollectionLayoutItem{
    /**
     * Creates a section background with a string to identify the element kind.
     * @paramLabel elementKind
     */
    static background(elementKind: Swift.String): NSCollectionLayoutDecorationItem;
    /**
     * The vertical stacking order of the decoration item in relation to other items in the section.
     */
    zIndex: Swift.Int
    /**
     * A string that identifies the type of decoration item.
     */
    elementKind: Swift.String
    /**
     * @paramLabel layoutSize
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize);
    /**
     * @paramLabel layoutSize
     * @paramLabel supplementaryItems
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, supplementaryItems: UIKit.NSCollectionLayoutSupplementaryItem[]);
}