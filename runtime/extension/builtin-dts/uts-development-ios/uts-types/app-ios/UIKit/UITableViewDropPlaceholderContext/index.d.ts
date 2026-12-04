import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object for tracking a placeholder cell that you added to your table during a drop operation.
 */
export interface UITableViewDropPlaceholderContext<UITableViewDropPlaceholderContext> extends UIDragAnimating, NSObjectProtocol{
    /**
     * The drag item represented by the placeholder cell.
     */
    dragItem: UIKit.UIDragItem
    /**
     * Exchanges the placeholder cell for a cell with the final content.
     * @paramLabel dataSourceUpdates
     */
    commitInsertion<UITableViewDropPlaceholderContext>(dataSourceUpdates: (param0: (Foundation.IndexPath))=> void): Swift.Bool;
    /**
     * Removes an unneeded placeholder cell from the table view.
     */
    deletePlaceholder<UITableViewDropPlaceholderContext>(): Swift.Bool;
}