import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The interface for initiating drags from a table view.
 */
export interface UITableViewDragDelegate<UITableViewDragDelegate> extends NSObjectProtocol{
    /**
     * Returns custom information about how to display the row at the specified location during the drag. 
     * @paramLabel _
     * @paramLabel itemsForBeginning
     * @paramLabel at
     */
    tableView<UITableViewDragDelegate>(param1: UIKit.UITableView, itemsForBeginning: UIKit.UIDragSession, at: Foundation.IndexPath): UIKit.UIDragItem[];
    /**
     * Returns custom information about how to display the row at the specified location during the drag. 
     * @paramLabel _
     * @paramLabel itemsForAddingTo
     * @paramLabel at
     * @paramLabel point
     */
    tableView<UITableViewDragDelegate>(param1: UIKit.UITableView, itemsForAddingTo: UIKit.UIDragSession, at: Foundation.IndexPath, point: CoreFoundation.CGPoint): UIKit.UIDragItem[];
    /**
     * Returns custom information about how to display the row at the specified location during the drag. 
     * @paramLabel _
     * @paramLabel dragPreviewParametersForRowAt
     */
    tableView<UITableViewDragDelegate>(param1: UIKit.UITableView, dragPreviewParametersForRowAt: Foundation.IndexPath): UIKit.UIDragPreviewParameters;
    /**
     * Returns custom information about how to display the row at the specified location during the drag. 
     * @paramLabel _
     * @paramLabel dragSessionWillBegin
     */
    tableView<UITableViewDragDelegate>(param1: UIKit.UITableView, dragSessionWillBegin: UIKit.UIDragSession): void;
    /**
     * Returns custom information about how to display the row at the specified location during the drag. 
     * @paramLabel _
     * @paramLabel dragSessionDidEnd
     */
    tableView<UITableViewDragDelegate>(param1: UIKit.UITableView, dragSessionDidEnd: UIKit.UIDragSession): void;
    /**
     * Returns custom information about how to display the row at the specified location during the drag. 
     * @paramLabel _
     * @paramLabel dragSessionAllowsMoveOperation
     */
    tableView<UITableViewDragDelegate>(param1: UIKit.UITableView, dragSessionAllowsMoveOperation: UIKit.UIDragSession): Swift.Bool;
    /**
     * Returns custom information about how to display the row at the specified location during the drag. 
     * @paramLabel _
     * @paramLabel dragSessionIsRestrictedToDraggingApplication
     */
    tableView<UITableViewDragDelegate>(param1: UIKit.UITableView, dragSessionIsRestrictedToDraggingApplication: UIKit.UIDragSession): Swift.Bool;
}