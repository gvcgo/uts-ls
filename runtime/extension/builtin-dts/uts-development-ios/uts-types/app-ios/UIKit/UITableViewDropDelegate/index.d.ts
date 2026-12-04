import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for handling drops in a table view.
 */
export interface UITableViewDropDelegate<UITableViewDropDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate when the drag operation ends.
     * @paramLabel _
     * @paramLabel performDropWith
     */
    tableView<UITableViewDropDelegate>(param1: UIKit.UITableView, performDropWith: UIKit.UITableViewDropCoordinator): void;
    /**
     * Notifies the delegate when the drag operation ends.
     * @paramLabel _
     * @paramLabel canHandle
     */
    tableView<UITableViewDropDelegate>(param1: UIKit.UITableView, canHandle: UIKit.UIDropSession): Swift.Bool;
    /**
     * Notifies the delegate when the drag operation ends.
     * @paramLabel _
     * @paramLabel dropSessionDidEnter
     */
    tableView<UITableViewDropDelegate>(param1: UIKit.UITableView, dropSessionDidEnter: UIKit.UIDropSession): void;
    /**
     * Notifies the delegate when the drag operation ends.
     * @paramLabel _
     * @paramLabel dropSessionDidUpdate
     * @paramLabel withDestinationIndexPath
     */
    tableView<UITableViewDropDelegate>(param1: UIKit.UITableView, dropSessionDidUpdate: UIKit.UIDropSession, withDestinationIndexPath: Foundation.IndexPath): UIKit.UITableViewDropProposal;
    /**
     * Notifies the delegate when the drag operation ends.
     * @paramLabel _
     * @paramLabel dropSessionDidExit
     */
    tableView<UITableViewDropDelegate>(param1: UIKit.UITableView, dropSessionDidExit: UIKit.UIDropSession): void;
    /**
     * Notifies the delegate when the drag operation ends.
     * @paramLabel _
     * @paramLabel dropSessionDidEnd
     */
    tableView<UITableViewDropDelegate>(param1: UIKit.UITableView, dropSessionDidEnd: UIKit.UIDropSession): void;
    /**
     * Notifies the delegate when the drag operation ends.
     * @paramLabel _
     * @paramLabel dropPreviewParametersForRowAt
     */
    tableView<UITableViewDropDelegate>(param1: UIKit.UITableView, dropPreviewParametersForRowAt: Foundation.IndexPath): UIKit.UIDragPreviewParameters;
}