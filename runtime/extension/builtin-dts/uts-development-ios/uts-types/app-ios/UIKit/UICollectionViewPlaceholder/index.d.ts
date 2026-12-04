import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A placeholder for an item dragged or dropped on a collection view.
 */
export class UICollectionViewPlaceholder extends ObjectiveC.NSObject{
    /**
     * Creates a placeholder object with the specified index path and reuse identifier.
     * @paramLabel insertionIndexPath
     * @paramLabel reuseIdentifier
     */
    constructor(insertionIndexPath: Foundation.IndexPath, reuseIdentifier: Swift.String);
    /**
     * The block that updates the contents of the placeholder cell.
     */
    cellUpdateHandler: (param0: (UIKit.UICollectionViewCell))=> void
}