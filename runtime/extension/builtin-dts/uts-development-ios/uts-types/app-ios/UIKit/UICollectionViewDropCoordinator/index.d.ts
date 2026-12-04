import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An interface for coordinating your custom drop-related actions with the collection view.
 */
export interface UICollectionViewDropCoordinator<UICollectionViewDropCoordinator> extends NSObjectProtocol{
    /**
     * The items being dragged.
     */
    items: UIKit.UICollectionViewDropItem[]
    /**
     * The index path at which to insert the item in the collection view.
     */
    destinationIndexPath: Foundation.IndexPath
    /**
     * The current proposal for how to incorporate the dropped items.
     */
    proposal: UIKit.UICollectionViewDropProposal
    /**
     * The drop session containing information about the transaction.
     */
    session: UIKit.UIDropSession
    /**
     * Animates the item to the specified location and inserts a placeholder cell at that location.
     * @paramLabel _
     * @paramLabel to
     */
    drop<UICollectionViewDropCoordinator>(param1: UIKit.UIDragItem, to: UIKit.UICollectionViewDropPlaceholder): UIKit.UICollectionViewDropPlaceholderContext;
    /**
     * Animates the item to the specified location and inserts a placeholder cell at that location.
     * @paramLabel _
     * @paramLabel toItemAt
     */
    drop<UICollectionViewDropCoordinator>(param1: UIKit.UIDragItem, toItemAt: Foundation.IndexPath): UIKit.UIDragAnimating;
    /**
     * Animates the item to the specified location and inserts a placeholder cell at that location.
     * @paramLabel _
     * @paramLabel intoItemAt
     * @paramLabel rect
     */
    drop<UICollectionViewDropCoordinator>(param1: UIKit.UIDragItem, intoItemAt: Foundation.IndexPath, rect: CoreFoundation.CGRect): UIKit.UIDragAnimating;
    /**
     * Animates the item to the specified location and inserts a placeholder cell at that location.
     * @paramLabel _
     * @paramLabel to
     */
    drop<UICollectionViewDropCoordinator>(param1: UIKit.UIDragItem, to: UIKit.UIDragPreviewTarget): UIKit.UIDragAnimating;
}