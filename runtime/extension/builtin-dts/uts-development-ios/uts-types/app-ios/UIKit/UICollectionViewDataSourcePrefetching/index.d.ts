import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A protocol that provides advance warning of the data requirements for a collection view, allowing the triggering of asynchronous data load operations.
 */
export interface UICollectionViewDataSourcePrefetching<UICollectionViewDataSourcePrefetching> extends NSObjectProtocol{
    /**
     * Cancels a previously triggered data prefetch request.
     * @paramLabel _
     * @paramLabel prefetchItemsAt
     */
    collectionView<UICollectionViewDataSourcePrefetching>(param1: UIKit.UICollectionView, prefetchItemsAt: Foundation.IndexPath[]): void;
    /**
     * Cancels a previously triggered data prefetch request.
     * @paramLabel _
     * @paramLabel cancelPrefetchingForItemsAt
     */
    collectionView<UICollectionViewDataSourcePrefetching>(param1: UIKit.UICollectionView, cancelPrefetchingForItemsAt: Foundation.IndexPath[]): void;
}