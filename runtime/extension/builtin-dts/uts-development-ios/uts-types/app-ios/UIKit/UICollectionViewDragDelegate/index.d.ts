import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The interface for initiating drags from a collection view.
 */
export interface UICollectionViewDragDelegate<UICollectionViewDragDelegate> extends NSObjectProtocol{
    /**
     * Returns a Boolean value that determines whether the source app and destination app must be the same for a drag session.
     * @paramLabel _
     * @paramLabel itemsForBeginning
     * @paramLabel at
     */
    collectionView<UICollectionViewDragDelegate>(param1: UIKit.UICollectionView, itemsForBeginning: UIKit.UIDragSession, at: Foundation.IndexPath): UIKit.UIDragItem[];
    /**
     * Returns a Boolean value that determines whether the source app and destination app must be the same for a drag session.
     * @paramLabel _
     * @paramLabel itemsForAddingTo
     * @paramLabel at
     * @paramLabel point
     */
    collectionView<UICollectionViewDragDelegate>(param1: UIKit.UICollectionView, itemsForAddingTo: UIKit.UIDragSession, at: Foundation.IndexPath, point: CoreFoundation.CGPoint): UIKit.UIDragItem[];
    /**
     * Returns a Boolean value that determines whether the source app and destination app must be the same for a drag session.
     * @paramLabel _
     * @paramLabel dragPreviewParametersForItemAt
     */
    collectionView<UICollectionViewDragDelegate>(param1: UIKit.UICollectionView, dragPreviewParametersForItemAt: Foundation.IndexPath): UIKit.UIDragPreviewParameters;
    /**
     * Returns a Boolean value that determines whether the source app and destination app must be the same for a drag session.
     * @paramLabel _
     * @paramLabel dragSessionWillBegin
     */
    collectionView<UICollectionViewDragDelegate>(param1: UIKit.UICollectionView, dragSessionWillBegin: UIKit.UIDragSession): void;
    /**
     * Returns a Boolean value that determines whether the source app and destination app must be the same for a drag session.
     * @paramLabel _
     * @paramLabel dragSessionDidEnd
     */
    collectionView<UICollectionViewDragDelegate>(param1: UIKit.UICollectionView, dragSessionDidEnd: UIKit.UIDragSession): void;
    /**
     * Returns a Boolean value that determines whether the source app and destination app must be the same for a drag session.
     * @paramLabel _
     * @paramLabel dragSessionAllowsMoveOperation
     */
    collectionView<UICollectionViewDragDelegate>(param1: UIKit.UICollectionView, dragSessionAllowsMoveOperation: UIKit.UIDragSession): Swift.Bool;
    /**
     * Returns a Boolean value that determines whether the source app and destination app must be the same for a drag session.
     * @paramLabel _
     * @paramLabel dragSessionIsRestrictedToDraggingApplication
     */
    collectionView<UICollectionViewDragDelegate>(param1: UIKit.UICollectionView, dragSessionIsRestrictedToDraggingApplication: UIKit.UIDragSession): Swift.Bool;
}