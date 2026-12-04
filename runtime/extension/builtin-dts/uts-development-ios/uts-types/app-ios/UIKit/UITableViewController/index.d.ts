import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that specializes in managing a table view.
 */
export class UITableViewController extends UIKit.UIViewController{
    /**
     * Creates a table view controller from data in an unarchiver.
     * @paramLabel style
     */
    constructor(style: UIKit.UITableView.Style);
    /**
     * Creates a table view controller from data in an unarchiver.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a table view controller from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns the table view managed by the controller object.
     */
    tableView: UIKit.UITableView
    /**
     * A Boolean value indicating if the controller clears the selection when the table appears.
     */
    clearsSelectionOnViewWillAppear: Swift.Bool
    /**
     * The refresh control used to update the table contents.
     */
    refreshControl: UIKit.UIRefreshControl
    /**
     * Creates a table view controller from data in an unarchiver.
     */
    constructor();
}