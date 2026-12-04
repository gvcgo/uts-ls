import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that contains information about a placeholder in the collection view.
 */
export interface UICollectionViewDropPlaceholderContext<UICollectionViewDropPlaceholderContext> extends UIDragAnimating, NSObjectProtocol{
    /**
     * The drag item being represented by the placeholder cell.
     */
    dragItem: UIKit.UIDragItem
    /**
     * Exchanges the placeholder cell for a cell with the final content.
     * @paramLabel dataSourceUpdates
     */
    commitInsertion<UICollectionViewDropPlaceholderContext>(dataSourceUpdates: (param0: (Foundation.IndexPath))=> void): Swift.Bool;
    /**
     * Removes an unneeded placeholder cell altogether from the collection view.
     */
    deletePlaceholder<UICollectionViewDropPlaceholderContext>(): Swift.Bool;
    /**
     * Updates the contents of the placeholder cell.
     */
    setNeedsCellUpdate<UICollectionViewDropPlaceholderContext>(): void;
}