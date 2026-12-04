import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that manages the display of a search bar, along with a table view that displays search results.
 */
export class UISearchDisplayController extends ObjectiveC.NSObject{
    /**
     * Returns a display controller initialized with the given search bar and contents controller.
     * @paramLabel searchBar
     * @paramLabel contentsController
     */
    constructor(searchBar: UIKit.UISearchBar, contentsController: UIKit.UIViewController);
    /**
     * The controller’s delegate.
     */
    delegate: UIKit.UISearchDisplayDelegate
    /**
     * The visibility state of the search interface.
     */
    isActive: Swift.Bool
    /**
     * Displays or hides the search interface, optionally with animation.
     * @paramLabel _
     * @paramLabel animated
     */
    setActive(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * The search bar.
     */
    searchBar: UIKit.UISearchBar
    /**
     * The view controller that manages the contents being searched.
     */
    searchContentsController: UIKit.UIViewController
    /**
     * The table view in which the search results are displayed.
     */
    searchResultsTableView: UIKit.UITableView
    /**
     * The data source for the table view in which the search results are displayed.
     */
    searchResultsDataSource: UIKit.UITableViewDataSource
    /**
     * The delegate for the table view in which the search results are displayed.
     */
    searchResultsDelegate: UIKit.UITableViewDelegate
    /**
     * The title for the search results view.
     */
    searchResultsTitle: Swift.String
    /**
     * Specifies that the navigation bar contains a search bar.
     */
    displaysSearchBarInNavigationBar: Swift.Bool
    /**
     * Represents the search display controller in a navigation controller’s navigation bar.
     */
    navigationItem: UIKit.UINavigationItem
    /**
     * Returns a display controller initialized with the given search bar and contents controller.
     */
    constructor();
}