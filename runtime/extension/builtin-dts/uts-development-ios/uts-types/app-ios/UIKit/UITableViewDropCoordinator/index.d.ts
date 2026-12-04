import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An interface for coordinating your custom drop-related actions with the table view.
 */
export interface UITableViewDropCoordinator<UITableViewDropCoordinator> extends NSObjectProtocol{
    /**
     * The items being dragged.
     */
    items: UIKit.UITableViewDropItem[]
    /**
     * The index path at which to insert the item into the table view.
     */
    destinationIndexPath: Foundation.IndexPath
    /**
     * The proposal for how to incorporate the dropped items.
     */
    proposal: UIKit.UITableViewDropProposal
    /**
     * The drop session containing information about the transaction.
     */
    session: UIKit.UIDropSession
    /**
     * Animates the item to the specified location and inserts a placeholder cell at that location.
     * @paramLabel _
     * @paramLabel to
     */
    drop<UITableViewDropCoordinator>(param1: UIKit.UIDragItem, to: UIKit.UITableViewDropPlaceholder): UIKit.UITableViewDropPlaceholderContext;
    /**
     * Animates the item to the specified location and inserts a placeholder cell at that location.
     * @paramLabel _
     * @paramLabel toRowAt
     */
    drop<UITableViewDropCoordinator>(param1: UIKit.UIDragItem, toRowAt: Foundation.IndexPath): UIKit.UIDragAnimating;
    /**
     * Animates the item to the specified location and inserts a placeholder cell at that location.
     * @paramLabel _
     * @paramLabel intoRowAt
     * @paramLabel rect
     */
    drop<UITableViewDropCoordinator>(param1: UIKit.UIDragItem, intoRowAt: Foundation.IndexPath, rect: CoreFoundation.CGRect): UIKit.UIDragAnimating;
    /**
     * Animates the item to the specified location and inserts a placeholder cell at that location.
     * @paramLabel _
     * @paramLabel to
     */
    drop<UITableViewDropCoordinator>(param1: UIKit.UIDragItem, to: UIKit.UIDragPreviewTarget): UIKit.UIDragAnimating;
}