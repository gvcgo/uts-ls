import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for handling drops in a collection view.
 */
export interface UICollectionViewDropDelegate<UICollectionViewDropDelegate> extends NSObjectProtocol{
    /**
     * Returns custom information about how to display the item at the specified location during the drop.
     * @paramLabel _
     * @paramLabel performDropWith
     */
    collectionView<UICollectionViewDropDelegate>(param1: UIKit.UICollectionView, performDropWith: UIKit.UICollectionViewDropCoordinator): void;
    /**
     * Returns custom information about how to display the item at the specified location during the drop.
     * @paramLabel _
     * @paramLabel canHandle
     */
    collectionView<UICollectionViewDropDelegate>(param1: UIKit.UICollectionView, canHandle: UIKit.UIDropSession): Swift.Bool;
    /**
     * Returns custom information about how to display the item at the specified location during the drop.
     * @paramLabel _
     * @paramLabel dropSessionDidEnter
     */
    collectionView<UICollectionViewDropDelegate>(param1: UIKit.UICollectionView, dropSessionDidEnter: UIKit.UIDropSession): void;
    /**
     * Returns custom information about how to display the item at the specified location during the drop.
     * @paramLabel _
     * @paramLabel dropSessionDidUpdate
     * @paramLabel withDestinationIndexPath
     */
    collectionView<UICollectionViewDropDelegate>(param1: UIKit.UICollectionView, dropSessionDidUpdate: UIKit.UIDropSession, withDestinationIndexPath: Foundation.IndexPath): UIKit.UICollectionViewDropProposal;
    /**
     * Returns custom information about how to display the item at the specified location during the drop.
     * @paramLabel _
     * @paramLabel dropSessionDidExit
     */
    collectionView<UICollectionViewDropDelegate>(param1: UIKit.UICollectionView, dropSessionDidExit: UIKit.UIDropSession): void;
    /**
     * Returns custom information about how to display the item at the specified location during the drop.
     * @paramLabel _
     * @paramLabel dropSessionDidEnd
     */
    collectionView<UICollectionViewDropDelegate>(param1: UIKit.UICollectionView, dropSessionDidEnd: UIKit.UIDropSession): void;
    /**
     * Returns custom information about how to display the item at the specified location during the drop.
     * @paramLabel _
     * @paramLabel dropPreviewParametersForItemAt
     */
    collectionView<UICollectionViewDropDelegate>(param1: UIKit.UICollectionView, dropPreviewParametersForItemAt: Foundation.IndexPath): UIKit.UIDragPreviewParameters;
}