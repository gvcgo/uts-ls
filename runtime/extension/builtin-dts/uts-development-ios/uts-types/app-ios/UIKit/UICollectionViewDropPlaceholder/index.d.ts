import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A placeholder for an item dropped on a collection view.
 */
export class UICollectionViewDropPlaceholder extends UIKit.UICollectionViewPlaceholder{
    /**
     * The object that provides the preview parameters for a drag item.
     */
    previewParametersProvider: (param0: (UIKit.UICollectionViewCell))=> UIKit.UIDragPreviewParameters
    /**
     * @paramLabel insertionIndexPath
     * @paramLabel reuseIdentifier
     */
    constructor(insertionIndexPath: Foundation.IndexPath, reuseIdentifier: Swift.String);
}