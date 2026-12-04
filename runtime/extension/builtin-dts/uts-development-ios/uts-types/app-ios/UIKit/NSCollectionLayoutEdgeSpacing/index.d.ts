import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that defines the space around the edges of items in a collection view.
 */
export class NSCollectionLayoutEdgeSpacing extends ObjectiveC.NSObject{
    /**
     * Creates an edge spacing object with the specified leading, top, trailing, and bottom spacing.
     * @paramLabel leading
     * @paramLabel top
     * @paramLabel trailing
     * @paramLabel bottom
     */
    constructor(leading: UIKit.NSCollectionLayoutSpacing, top: UIKit.NSCollectionLayoutSpacing, trailing: UIKit.NSCollectionLayoutSpacing, bottom: UIKit.NSCollectionLayoutSpacing);
    /**
     * The leading edge spacing value.
     */
    leading: UIKit.NSCollectionLayoutSpacing
    /**
     * The top edge spacing value.
     */
    top: UIKit.NSCollectionLayoutSpacing
    /**
     * The trailing edge spacing value.
     */
    trailing: UIKit.NSCollectionLayoutSpacing
    /**
     * The bottom edge spacing value.
     */
    bottom: UIKit.NSCollectionLayoutSpacing
}