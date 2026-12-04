import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A protocol that provides advance warning of the data requirements for a table view, allowing you to start potentially long-running data operations early.
 */
export interface UITableViewDataSourcePrefetching<UITableViewDataSourcePrefetching> extends NSObjectProtocol{
    /**
     * Cancels a previously triggered data prefetch request.
     * @paramLabel _
     * @paramLabel prefetchRowsAt
     */
    tableView<UITableViewDataSourcePrefetching>(param1: UIKit.UITableView, prefetchRowsAt: Foundation.IndexPath[]): void;
    /**
     * Cancels a previously triggered data prefetch request.
     * @paramLabel _
     * @paramLabel cancelPrefetchingForRowsAt
     */
    tableView<UITableViewDataSourcePrefetching>(param1: UIKit.UITableView, cancelPrefetchingForRowsAt: Foundation.IndexPath[]): void;
}