import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for the delegate of a search display controller.
 */
export interface UISearchDisplayDelegate<UISearchDisplayDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the controller is about to begin searching.
     * @paramLabel _
     */
    searchDisplayControllerWillBeginSearch<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController): void;
    /**
     * Tells the delegate that the controller has started searching. 
     * @paramLabel _
     */
    searchDisplayControllerDidBeginSearch<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController): void;
    /**
     * Tells the delegate that the controller is about to end searching. 
     * @paramLabel _
     */
    searchDisplayControllerWillEndSearch<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController): void;
    /**
     * Tells the delegate that the controller has finished searching. 
     * @paramLabel _
     */
    searchDisplayControllerDidEndSearch<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController): void;
    /**
     * Asks the delegate if the table view should be reloaded for a given scope. 
     * @paramLabel _
     * @paramLabel didLoadSearchResultsTableView
     */
    searchDisplayController<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController, didLoadSearchResultsTableView: UIKit.UITableView): void;
    /**
     * Asks the delegate if the table view should be reloaded for a given scope. 
     * @paramLabel _
     * @paramLabel willUnloadSearchResultsTableView
     */
    searchDisplayController<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController, willUnloadSearchResultsTableView: UIKit.UITableView): void;
    /**
     * Asks the delegate if the table view should be reloaded for a given scope. 
     * @paramLabel _
     * @paramLabel willShowSearchResultsTableView
     */
    searchDisplayController<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController, willShowSearchResultsTableView: UIKit.UITableView): void;
    /**
     * Asks the delegate if the table view should be reloaded for a given scope. 
     * @paramLabel _
     * @paramLabel didShowSearchResultsTableView
     */
    searchDisplayController<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController, didShowSearchResultsTableView: UIKit.UITableView): void;
    /**
     * Asks the delegate if the table view should be reloaded for a given scope. 
     * @paramLabel _
     * @paramLabel willHideSearchResultsTableView
     */
    searchDisplayController<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController, willHideSearchResultsTableView: UIKit.UITableView): void;
    /**
     * Asks the delegate if the table view should be reloaded for a given scope. 
     * @paramLabel _
     * @paramLabel didHideSearchResultsTableView
     */
    searchDisplayController<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController, didHideSearchResultsTableView: UIKit.UITableView): void;
    /**
     * Asks the delegate if the table view should be reloaded for a given scope. 
     * @paramLabel _
     * @paramLabel shouldReloadTableForSearch
     */
    searchDisplayController<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController, shouldReloadTableForSearch: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the table view should be reloaded for a given scope. 
     * @paramLabel _
     * @paramLabel shouldReloadTableForSearchScope
     */
    searchDisplayController<UISearchDisplayDelegate>(param1: UIKit.UISearchDisplayController, shouldReloadTableForSearchScope: Swift.Int): Swift.Bool;
}