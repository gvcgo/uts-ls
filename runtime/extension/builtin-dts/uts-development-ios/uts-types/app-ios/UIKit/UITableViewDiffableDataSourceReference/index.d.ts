import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The Swift representation of the Objective-C object you use to manage data and provide items for a table view.
 */
export class UITableViewDiffableDataSourceReference extends ObjectiveC.NSObject{
    /**
     * Creates a diffable data source with the specified cell provider, and connects it to the specified table view.
     * @paramLabel tableView
     * @paramLabel cellProvider
     */
    constructor(tableView: UIKit.UITableView, cellProvider: (param0: [UIKit.UITableView, Foundation.IndexPath, any])=> UIKit.UITableViewCell);
    /**
     * Returns a representation of the current state of the data in the table view.
     */
    snapshot(): UIKit.NSDiffableDataSourceSnapshotReference;
    /**
     * Resets the UI to reflect the state of the data in the snapshot without computing a diff or animating the changes, optionally executing a completion handler.
     * @paramLabel _
     * @paramLabel animatingDifferences
     */
    applySnapshot(param1: UIKit.NSDiffableDataSourceSnapshotReference, animatingDifferences: Swift.Bool): void;
    /**
     * Resets the UI to reflect the state of the data in the snapshot without computing a diff or animating the changes, optionally executing a completion handler.
     * @paramLabel _
     * @paramLabel animatingDifferences
     * @paramLabel completion
     */
    applySnapshot(param1: UIKit.NSDiffableDataSourceSnapshotReference, animatingDifferences: Swift.Bool, completion: (param0: void)=> void): void;
    /**
     * Resets the UI to reflect the state of the data in the snapshot without computing a diff or animating the changes, optionally executing a completion handler.
     * @paramLabel usingReloadData
     */
    applySnapshot(usingReloadData: UIKit.NSDiffableDataSourceSnapshotReference): void;
    /**
     * Resets the UI to reflect the state of the data in the snapshot without computing a diff or animating the changes, optionally executing a completion handler.
     * @paramLabel usingReloadData
     * @paramLabel completion
     */
    applySnapshot(usingReloadData: UIKit.NSDiffableDataSourceSnapshotReference, completion: (param0: void)=> void): void;
    /**
     * Returns an identifier for the section at the index you specify in the table view.
     * @paramLabel for
     */
    sectionIdentifier(_for: Swift.Int): any;
    /**
     * Returns an index for the section with the identifier you specify in the table view.
     * @paramLabel forSectionIdentifier
     */
    index(forSectionIdentifier: any): Swift.Int;
    /**
     * Returns an identifier for the item at the specified index path in the table view.
     * @paramLabel for
     */
    itemIdentifier(_for: Foundation.IndexPath): any;
    /**
     * Returns an index path for the item with the specified identifier in the table view.
     * @paramLabel forItemIdentifier
     */
    indexPath(forItemIdentifier: any): Foundation.IndexPath;
    /**
     * The default type of animation to use when inserting or deleting rows.
     */
    defaultRowAnimation: UIKit.UITableView.RowAnimation
}