import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * The width and the height of an item in a collection view.
 */
export class NSCollectionLayoutSize extends ObjectiveC.NSObject{
    /**
     * Creates a size with the specified width and height dimensions.
     * @paramLabel widthDimension
     * @paramLabel heightDimension
     */
    constructor(widthDimension: UIKit.NSCollectionLayoutDimension, heightDimension: UIKit.NSCollectionLayoutDimension);
    /**
     * The width dimension of an item in a collection view layout.
     */
    widthDimension: UIKit.NSCollectionLayoutDimension
    /**
     * The height dimension of an item in a collection view layout.
     */
    heightDimension: UIKit.NSCollectionLayoutDimension
}