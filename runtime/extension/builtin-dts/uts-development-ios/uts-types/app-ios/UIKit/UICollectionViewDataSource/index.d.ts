import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The methods adopted by the object you use to manage data and provide cells for a collection view.
 */
export interface UICollectionViewDataSource<UICollectionViewDataSource> extends NSObjectProtocol{
    /**
     * Asks the data source to return the index path of a collection view item that corresponds to one of your index entries.
     * @paramLabel _
     * @paramLabel numberOfItemsInSection
     */
    collectionView<UICollectionViewDataSource>(param1: UIKit.UICollectionView, numberOfItemsInSection: Swift.Int): Swift.Int;
    /**
     * Asks the data source to return the index path of a collection view item that corresponds to one of your index entries.
     * @paramLabel _
     * @paramLabel cellForItemAt
     */
    collectionView<UICollectionViewDataSource>(param1: UIKit.UICollectionView, cellForItemAt: Foundation.IndexPath): UIKit.UICollectionViewCell;
    /**
     * Asks your data source object for the number of sections in the collection view.
     * @paramLabel in
     */
    numberOfSections<UICollectionViewDataSource>(_in: UIKit.UICollectionView): Swift.Int;
    /**
     * Asks the data source to return the index path of a collection view item that corresponds to one of your index entries.
     * @paramLabel _
     * @paramLabel viewForSupplementaryElementOfKind
     * @paramLabel at
     */
    collectionView<UICollectionViewDataSource>(param1: UIKit.UICollectionView, viewForSupplementaryElementOfKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionReusableView;
    /**
     * Asks the data source to return the index path of a collection view item that corresponds to one of your index entries.
     * @paramLabel _
     * @paramLabel canMoveItemAt
     */
    collectionView<UICollectionViewDataSource>(param1: UIKit.UICollectionView, canMoveItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Asks the data source to return the index path of a collection view item that corresponds to one of your index entries.
     * @paramLabel _
     * @paramLabel moveItemAt
     * @paramLabel to
     */
    collectionView<UICollectionViewDataSource>(param1: UIKit.UICollectionView, moveItemAt: Foundation.IndexPath, to: Foundation.IndexPath): void;
    /**
     * Asks the data source to return the titles for the index items to display for the collection view.
     * @paramLabel for
     */
    indexTitles<UICollectionViewDataSource>(_for: UIKit.UICollectionView): Swift.String[];
    /**
     * Asks the data source to return the index path of a collection view item that corresponds to one of your index entries.
     * @paramLabel _
     * @paramLabel indexPathForIndexTitle
     * @paramLabel at
     */
    collectionView<UICollectionViewDataSource>(param1: UIKit.UICollectionView, indexPathForIndexTitle: Swift.String, at: Swift.Int): Foundation.IndexPath;
}