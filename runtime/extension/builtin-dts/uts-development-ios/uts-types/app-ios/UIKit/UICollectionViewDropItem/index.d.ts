import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The data associated with an item being dropped into the collection view. 
 */
export interface UICollectionViewDropItem<UICollectionViewDropItem> extends NSObjectProtocol{
    /**
     * The item that was dragged. 
     */
    dragItem: UIKit.UIDragItem
    /**
     * The index path of the item in the collection view, if any.
     */
    sourceIndexPath: Foundation.IndexPath
    /**
     * The size of the drag item's preview. 
     */
    previewSize: CoreFoundation.CGSize
}