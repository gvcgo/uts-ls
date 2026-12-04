import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A container for a set of items that lays out the items along a path.
 */
export class NSCollectionLayoutGroup extends UIKit.NSCollectionLayoutItem{
    /**
     * Creates a group of the specified size, containing an array of equally sized items arranged in a horizontal line up to the number specified by count.
     * @paramLabel layoutSize
     * @paramLabel repeatingSubitem
     * @paramLabel count
     */
    static horizontal(layoutSize: UIKit.NSCollectionLayoutSize, repeatingSubitem: UIKit.NSCollectionLayoutItem, count: Swift.Int): NSCollectionLayoutGroup;
    /**
     * Creates a group of the specified size, containing an array of equally sized items arranged in a horizontal line up to the number specified by count.
     * @paramLabel layoutSize
     * @paramLabel subitems
     */
    static horizontal(layoutSize: UIKit.NSCollectionLayoutSize, subitems: UIKit.NSCollectionLayoutItem[]): NSCollectionLayoutGroup;
    /**
     * Creates a group of the specified size, containing an array of equally sized items arranged in a vertical line up to the number specified by count.
     * @paramLabel layoutSize
     * @paramLabel repeatingSubitem
     * @paramLabel count
     */
    static vertical(layoutSize: UIKit.NSCollectionLayoutSize, repeatingSubitem: UIKit.NSCollectionLayoutItem, count: Swift.Int): NSCollectionLayoutGroup;
    /**
     * Creates a group of the specified size, containing an array of equally sized items arranged in a vertical line up to the number specified by count.
     * @paramLabel layoutSize
     * @paramLabel subitems
     */
    static vertical(layoutSize: UIKit.NSCollectionLayoutSize, subitems: UIKit.NSCollectionLayoutItem[]): NSCollectionLayoutGroup;
    /**
     * Creates a group of the specified size, with an item provider that creates a custom arrangement for those items.
     * @paramLabel layoutSize
     * @paramLabel itemProvider
     */
    static custom(layoutSize: UIKit.NSCollectionLayoutSize, itemProvider: (param0: (UIKit.NSCollectionLayoutEnvironment))=> UIKit.NSCollectionLayoutGroupCustomItem[]): NSCollectionLayoutGroup;
    /**
     * An array of the supplementary items that are anchored to the group.
     */
    supplementaryItems: UIKit.NSCollectionLayoutSupplementaryItem[]
    /**
     * The amount of space between the items in the group.
     */
    interItemSpacing: UIKit.NSCollectionLayoutSpacing
    /**
     * An array of the items contained in the group.
     */
    subitems: UIKit.NSCollectionLayoutItem[]
    /**
     * Returns a string with an ASCII representation of the group.
     */
    visualDescription(): Swift.String;
    /**
     * @paramLabel layoutSize
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize);
    /**
     * @paramLabel layoutSize
     * @paramLabel supplementaryItems
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, supplementaryItems: UIKit.NSCollectionLayoutSupplementaryItem[]);
    /**
     * Creates a group of the specified size, containing an array of equally sized items arranged in a horizontal line up to the number specified by count.
     * @paramLabel layoutSize
     * @paramLabel subitem
     * @paramLabel count
     */
    static horizontal(layoutSize: UIKit.NSCollectionLayoutSize, subitem: UIKit.NSCollectionLayoutItem, count: Swift.Int): NSCollectionLayoutGroup;
    /**
     * Creates a group of the specified size, containing an array of equally sized items arranged in a vertical line up to the number specified by count.
     * @paramLabel layoutSize
     * @paramLabel subitem
     * @paramLabel count
     */
    static vertical(layoutSize: UIKit.NSCollectionLayoutSize, subitem: UIKit.NSCollectionLayoutItem, count: Swift.Int): NSCollectionLayoutGroup;
    /**
     * Creates a group that repeats the specified subitem a certain number of times along the horizontal axis.
     * @paramLabel with
     * @paramLabel repeatingSubitem
     * @paramLabel count
     */
    static horizontalGroup(_with: UIKit.NSCollectionLayoutSize, repeatingSubitem: UIKit.NSCollectionLayoutItem, count: Swift.Int): UIKit.NSCollectionLayoutGroup;
    /**
     * Creates a group that repeats the specified subitem a certain number of times along the vertical axis.
     * @paramLabel with
     * @paramLabel repeatingSubitem
     * @paramLabel count
     */
    static verticalGroup(_with: UIKit.NSCollectionLayoutSize, repeatingSubitem: UIKit.NSCollectionLayoutItem, count: Swift.Int): UIKit.NSCollectionLayoutGroup;
}